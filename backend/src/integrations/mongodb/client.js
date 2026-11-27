import { MongoClient } from "mongodb";
import { config as dotenvConfig } from "dotenv";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenvConfig({ path: resolve(__dirname, "../../../../.env") });

const URI = process.env.MONGODB_URI?.trim();
const DB_NAME = URI ? new URL(URI).pathname.replace(/^\/+/, "") || "basketo" : "basketo";
let client = null;
let db = null;
let connecting = null;
async function connect() {
  if (!URI) {
    throw new Error("MongoDB is not configured. Set MONGODB_URI in your local .env file.");
  }
  if (db) return db;
  if (connecting) return connecting;
  connecting = (async () => {
    const mongoClient = new MongoClient(URI, { serverSelectionTimeoutMS: 10000 });
    try {
      await mongoClient.connect();
      client = mongoClient;
      db = mongoClient.db(DB_NAME);
      return db;
    } catch {
      await mongoClient.close().catch(() => undefined);
      throw new Error(
        "MongoDB connection failed. Check MONGODB_URI, credentials, and network access.",
      );
    }
  })();
  try {
    return await connecting;
  } finally {
    connecting = null;
  }
}
export async function getMongoDb() {
  return connect();
}
export async function getMongoClient() {
  await connect();
  if (!client) throw new Error("MongoDB client is not connected.");
  return client;
}
export async function closeMongoDb() {
  if (client) {
    await client.close();
    client = null;
    db = null;
    connecting = null;
  }
}
/** Cached, lazily-created collections. Safe to call from server + client. */
export function collections() {
  return {
    users: () => getMongoDb().then((d) => d.collection("users")),
    addresses: () => getMongoDb().then((d) => d.collection("addresses")),
    orders: () => getMongoDb().then((d) => d.collection("orders")),
    coupons: () => getMongoDb().then((d) => d.collection("coupons")),
    notifications: () => getMongoDb().then((d) => d.collection("notifications")),
    wishlist: () => getMongoDb().then((d) => d.collection("wishlist")),
    reviews: () => getMongoDb().then((d) => d.collection("reviews")),
    cart: () => getMongoDb().then((d) => d.collection("cart")),
    userData: () => getMongoDb().then((d) => d.collection("user_data")),
    registeredUsers: () => getMongoDb().then((d) => d.collection("registered_users")),
  };
}
