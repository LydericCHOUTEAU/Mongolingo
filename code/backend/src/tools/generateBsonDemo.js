import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { BSON } from "bson";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..", "..", "..");
const jsonDir = path.join(rootDir, "demo-data", "json");
const bsonDir = path.join(rootDir, "demo-data", "bson");

async function main() {
  await fs.mkdir(bsonDir, { recursive: true });
  const files = (await fs.readdir(jsonDir)).filter((file) => file.endsWith(".json"));

  for (const file of files) {
    const collection = path.basename(file, ".json");
    const raw = await fs.readFile(path.join(jsonDir, file), "utf8");
    const docs = JSON.parse(raw);
    const payload = BSON.serialize({ documents: docs });
    const outputPath = path.join(bsonDir, `${collection}.bson`);
    await fs.writeFile(outputPath, payload);
    console.log(`Generated ${outputPath}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
