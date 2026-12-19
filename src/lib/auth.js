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
    maxPoolSize: 1,
    minPoolSize: 0,
    maxIdleTimeMS: 10000,
    serverSelectionTimeoutMS: 8000,
    connectTimeoutMS: 8000,
  });

  client.on("topologyClosed", () => {
    if (globalThis._pizzaHubMongoClient === client) {
      globalThis._pizzaHubMongoClient = undefined;
      globalThis._pizzaHubMongoConnectPromise = undefined;
    }
  });

  return client;
}

export function resetMongoCache() {
  const existing = globalThis._pizzaHubMongoClient;
  globalThis._pizzaHubMongoClient = undefined;
  globalThis._pizzaHubMongoConnectPromise = undefined;
  if (existing) {
    existing.close().catch(() => {});
  }
}

function getMongoClient() {
  if (!globalThis._pizzaHubMongoClient) {
    globalThis._pizzaHubMongoClient = createNewClient();
  }
  return globalThis._pizzaHubMongoClient;
}

export async function ensureMongoConnected() {
  let client = getMongoClient();

  if (client.topology?.isClosed?.()) {
    resetMongoCache();
    client = getMongoClient();
  }

  if (!globalThis._pizzaHubMongoConnectPromise) {
    globalThis._pizzaHubMongoConnectPromise = client
      .connect()
      .then(() => client)
      .catch((err) => {
        resetMongoCache();
        throw err;
      });
  }

  await globalThis._pizzaHubMongoConnectPromise;
  return client;
}

function buildAuth(client) {
  const db = client.db("pizzahub");
  return betterAuth({
    database: mongodbAdapter(db, { client }),
    trustedOrigins: [
      "http://localhost:3000",
      "https://pizzahub-client-roan.vercel.app",
      "https://*.vercel.app",
    ],
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 6,
    },
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      },
    },
    user: {
      additionalFields: {
        role: { type: "string", required: true, defaultValue: "customer", input: true },
        isBlocked: { type: "boolean", required: false, defaultValue: false, input: false },
        businessName: { type: "string", required: false, input: false },
        subscriptionPlan: { type: "string", required: false, defaultValue: "free", input: false },
        subscriptionExpiresAt: { type: "date", required: false, input: false },
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => ({
            data: {
              ...user,
              role: user.role === "vendor" ? "vendor" : "customer",
            },
          }),
        },
      },
    },
    plugins: [jwt()],
  });
}

export async function getAuthInstance() {
  const client = await ensureMongoConnected();
  return buildAuth(client);
}

export const auth = buildAuth(getMongoClient());