import "dotenv/config";
import cors from "cors";
import express from "express";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

import { getDb } from "./db.js";
import { quizzes } from "./data/quizzes.js";
import {
  ensureDir,
  exportBsonBackup,
  exportJsonBackup,
  importBsonFile,
  importJsonFile
} from "./utils/backup.js";
import { hasForbiddenOperators, normalizeQueryText } from "./utils/validate.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "5mb" }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..", "..");
const demoDataDir = path.join(rootDir, "demo-data");
const backupsDir = path.join(rootDir, "backups");
const schemasDir = path.join(rootDir, "schemas");

const ALLOWED_OPERATIONS = new Set(["find", "aggregate", "countDocuments", "distinct"]);

function toPublicQuiz(quiz) {
  return {
    id: quiz.id,
    level: quiz.level,
    title: quiz.title,
    prompt: quiz.prompt,
    explanation: quiz.explanation,
    solutionText: quiz.solutionText
  };
}

async function executeOperation(db, executable) {
  const { collection, operation, args = {} } = executable;

  if (!ALLOWED_OPERATIONS.has(operation)) {
    throw new Error(`Operation not allowed: ${operation}`);
  }

  if (hasForbiddenOperators(args)) {
    throw new Error("Forbidden operators detected in query payload.");
  }

  const coll = db.collection(collection);

  if (operation === "find") {
    let cursor = coll.find(args.filter || {}, {
      projection: args.projection || undefined
    });

    if (args.sort) {
      cursor = cursor.sort(args.sort);
    }

    if (typeof args.limit === "number") {
      cursor = cursor.limit(args.limit);
    }

    return cursor.toArray();
  }

  if (operation === "aggregate") {
    return coll.aggregate(args.pipeline || []).toArray();
  }

  if (operation === "countDocuments") {
    const count = await coll.countDocuments(args.filter || {});
    return [{ count }];
  }

  if (operation === "distinct") {
    const values = await coll.distinct(args.field, args.filter || {});
    return values.map((value) => ({ value }));
  }

  return [];
}

app.get("/api/health", async (_req, res) => {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    res.json({ ok: true, service: "mongolingo-api" });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.get("/api/quiz", (_req, res) => {
  res.json(quizzes.map(toPublicQuiz));
});

app.get("/api/quiz/:id", (req, res) => {
  const id = Number(req.params.id);
  const quiz = quizzes.find((item) => item.id === id);

  if (!quiz) {
    return res.status(404).json({ error: "Quiz not found." });
  }

  return res.json(toPublicQuiz(quiz));
});

app.post("/api/quiz/:id/check", (req, res) => {
  const id = Number(req.params.id);
  const quiz = quizzes.find((item) => item.id === id);

  if (!quiz) {
    return res.status(404).json({ error: "Quiz not found." });
  }

  const answer = req.body?.answer || "";
  const accepted = normalizeQueryText(quiz.solutionText);
  const submitted = normalizeQueryText(answer);

  const isCorrect = submitted === accepted;

  return res.json({
    isCorrect,
    expected: quiz.solutionText,
    explanation: quiz.explanation
  });
});

app.post("/api/quiz/:id/run-solution", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const quiz = quizzes.find((item) => item.id === id);

    if (!quiz) {
      return res.status(404).json({ error: "Quiz not found." });
    }

    const db = await getDb();
    const result = await executeOperation(db, quiz.executable);

    return res.json({
      quizId: quiz.id,
      title: quiz.title,
      rows: result,
      count: result.length
    });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

app.post("/api/run-query", async (req, res) => {
  try {
    const payload = req.body;
    if (!payload || typeof payload !== "object") {
      return res.status(400).json({ error: "Body must be a query payload object." });
    }

    if (!payload.collection || !payload.operation) {
      return res.status(400).json({ error: "collection and operation are required." });
    }

    const db = await getDb();
    const rows = await executeOperation(db, payload);

    return res.json({ rows, count: rows.length });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

app.get("/api/schemas", async (_req, res) => {
  try {
    const files = await fs.readdir(schemasDir);
    const jsonFiles = files.filter((file) => file.endsWith(".json"));

    const content = await Promise.all(
      jsonFiles.map(async (file) => {
        const fullPath = path.join(schemasDir, file);
        const raw = await fs.readFile(fullPath, "utf8");
        return {
          file,
          schema: JSON.parse(raw)
        };
      })
    );

    return res.json(content);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.post("/api/import/demo", async (_req, res) => {
  try {
    const db = await getDb();
    const jsonDir = path.join(demoDataDir, "json");
    await ensureDir(jsonDir);

    const files = (await fs.readdir(jsonDir)).filter((name) => name.endsWith(".json"));
    if (files.length === 0) {
      return res.status(400).json({ error: "No JSON files found in demo-data/json." });
    }

    const report = [];
    for (const file of files) {
      const collection = path.basename(file, ".json");
      const fullPath = path.join(jsonDir, file);
      await db.collection(collection).deleteMany({});
      const inserted = await importJsonFile(db, collection, fullPath);
      report.push({ collection, inserted, source: file });
    }

    return res.json({ imported: report });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.post("/api/import/bson", async (_req, res) => {
  try {
    const db = await getDb();
    const bsonDir = path.join(demoDataDir, "bson");
    await ensureDir(bsonDir);

    const files = (await fs.readdir(bsonDir)).filter((name) => name.endsWith(".bson"));
    if (files.length === 0) {
      return res.status(400).json({ error: "No BSON files found in demo-data/bson." });
    }

    const report = [];
    for (const file of files) {
      const collection = path.basename(file, ".bson");
      const fullPath = path.join(bsonDir, file);
      await db.collection(collection).deleteMany({});
      const inserted = await importBsonFile(db, collection, fullPath);
      report.push({ collection, inserted, source: file });
    }

    return res.json({ imported: report });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.post("/api/backup/json", async (_req, res) => {
  try {
    const db = await getDb();
    const folderName = `json-${new Date().toISOString().replace(/[:.]/g, "-")}`;
    const outputDir = path.join(backupsDir, folderName);
    const files = await exportJsonBackup(db, outputDir);
    return res.json({ format: "json", outputDir, files });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.post("/api/backup/bson", async (_req, res) => {
  try {
    const db = await getDb();
    const folderName = `bson-${new Date().toISOString().replace(/[:.]/g, "-")}`;
    const outputDir = path.join(backupsDir, folderName);
    const files = await exportBsonBackup(db, outputDir);
    return res.json({ format: "bson", outputDir, files });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

const port = Number(process.env.PORT || 4000);

app.listen(port, () => {
  console.log(`Mongolingo API running on http://localhost:${port}`);
});
