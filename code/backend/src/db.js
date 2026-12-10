import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI;
const dbName = process.env.MONGO_DB_NAME || "mongolingo";

if (!uri) {
  throw new Error("Missing MONGO_URI in backend environment.");
}

const client = new MongoClient(uri);

let cachedDb = null;

export async function getDb() {
  if (cachedDb) {
    return cachedDb;
  }

  await client.connect();
  cachedDb = client.db(dbName);
  return cachedDb;
}

export async function closeDb() {
  await client.close();
  cachedDb = null;
}
