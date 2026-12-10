import fs from "fs/promises";
import path from "path";
import { BSON } from "bson";

function buildUniqueBackupFileName(collectionName, ext, usedNames) {
  const sanitizedBase = String(collectionName).replace(/[<>:"/\\|?*\x00-\x1F]/g, "_");
  let candidate = `${sanitizedBase}.${ext}`;
  let key = candidate.toLowerCase();
  let index = 2;

  while (usedNames.has(key)) {
    candidate = `${sanitizedBase}__${index}.${ext}`;
    key = candidate.toLowerCase();
    index += 1;
  }

  usedNames.add(key);
  return candidate;
}

export async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

export async function exportJsonBackup(db, outputDir) {
  await ensureDir(outputDir);
  const collections = await db.listCollections().toArray();
  const result = [];
  const usedNames = new Set();

  for (const coll of collections) {
    const docs = await db.collection(coll.name).find({}).toArray();
    const fileName = buildUniqueBackupFileName(coll.name, "json", usedNames);
    const filePath = path.join(outputDir, fileName);
    await fs.writeFile(filePath, JSON.stringify(docs, null, 2), "utf8");
    result.push({ collection: coll.name, file: filePath, count: docs.length });
  }

  return result;
}

export async function exportBsonBackup(db, outputDir) {
  await ensureDir(outputDir);
  const collections = await db.listCollections().toArray();
  const result = [];
  const usedNames = new Set();

  for (const coll of collections) {
    const docs = await db.collection(coll.name).find({}).toArray();
    const payload = BSON.serialize({ documents: docs });
    const fileName = buildUniqueBackupFileName(coll.name, "bson", usedNames);
    const filePath = path.join(outputDir, fileName);
    await fs.writeFile(filePath, payload);
    result.push({ collection: coll.name, file: filePath, count: docs.length });
  }

  return result;
}

export async function importJsonFile(db, collectionName, filePath) {
  const raw = await fs.readFile(filePath, "utf8");
  const docs = JSON.parse(raw);
  if (!Array.isArray(docs)) {
    throw new Error(`JSON file ${filePath} must contain an array of documents.`);
  }

  if (docs.length > 0) {
    await db.collection(collectionName).insertMany(docs);
  }

  return docs.length;
}

export async function importBsonFile(db, collectionName, filePath) {
  const raw = await fs.readFile(filePath);
  const decoded = BSON.deserialize(raw);
  const docs = Array.isArray(decoded.documents) ? decoded.documents : [];

  if (docs.length > 0) {
    await db.collection(collectionName).insertMany(docs);
  }

  return docs.length;
}
