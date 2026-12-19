import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI is missing");
}

function createNewClient() {
  const client = new MongoClient(uri, {
    maxPoolSize: 10,
    minPoolSize: 0,
  });

  // কানেকশন বা topology বন্ধ হয়ে গেলে ক্যাশ ক্লিয়ার করে দেবে
  client.on("topologyClosed", () => {
    globalThis._pizzaHubMongoClient = undefined;
    globalThis._pizzaHubMongoConnectPromise = undefined;
  });

  return client;
}

function getMongoClient() {
  if (!globalThis._pizzaHubMongoClient) {
    globalThis._pizzaHubMongoClient = createNewClient();
  }
  return globalThis._pizzaHubMongoClient;
}

export async function ensureMongoConnected() {
  let client = getMongoClient();
  const isClosed = client.topology?.isClosed?.();

  if (isClosed) {
    globalThis._pizzaHubMongoClient = createNewClient();
    globalThis._pizzaHubMongoConnectPromise = undefined;
    client = globalThis._pizzaHubMongoClient;
  }

  if (!globalThis._pizzaHubMongoConnectPromise) {
    globalThis._pizzaHubMongoConnectPromise = client.connect().catch((err) => {
      globalThis._pizzaHubMongoClient = undefined;
      globalThis._pizzaHubMongoConnectPromise = undefined;
      throw err;
    });
  }

  await globalThis._pizzaHubMongoConnectPromise;
  return client;
}

const client = getMongoClient();
const db = client.db("pizzahub");

// ... আপনার বাকি betterAuth({ ... }) কোড আগের মতোই থাকবে