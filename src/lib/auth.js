import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI is missing");
}

function getMongoClient() {
  if (!globalThis._pizzaHubMongoClient) {
    globalThis._pizzaHubMongoClient = new MongoClient(uri, {
      maxPoolSize: 10,
      minPoolSize: 0,
    });
  }
  return globalThis._pizzaHubMongoClient;
}

export async function ensureMongoConnected() {
  const client = getMongoClient();
  if (!globalThis._pizzaHubMongoConnectPromise) {
    globalThis._pizzaHubMongoConnectPromise = client.connect().catch((err) => {
      globalThis._pizzaHubMongoConnectPromise = undefined;
      throw err;
    });
  }
  await globalThis._pizzaHubMongoConnectPromise;
  return client;
}

const client = getMongoClient();
const db = client.db("pizzahub");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  // Invalid origin এরর ফিক্স করার জন্য এই অংশটুকু যোগ করা হয়েছে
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
      role: {
        type: "string",
        required: true,
        defaultValue: "customer",
        input: true,
      },
      isBlocked: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
      businessName: {
        type: "string",
        required: false,
        input: false,
      },
      subscriptionPlan: {
        type: "string",
        required: false,
        defaultValue: "free",
        input: false,
      },
      subscriptionExpiresAt: {
        type: "date",
        required: false,
        input: false,
      },
    },
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          return {
            data: {
              ...user,
              role: user.role === "vendor" ? "vendor" : "customer",
            },
          };
        },
      },
    },
  },

  plugins: [jwt()],
});