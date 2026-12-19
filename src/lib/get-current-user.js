import { auth, ensureMongoConnected } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

function isTopologyClosedError(error) {
  return (
    error?.name === "MongoTopologyClosedError" ||
    error?.cause?.name === "MongoTopologyClosedError"
  );
}

const getCurrentUser = async () => {
  await ensureMongoConnected();

  let session;
  try {
    session = await auth.api.getSession({
      headers: await headers(),
    });
  } catch (error) {
    if (!isTopologyClosedError(error)) {
      throw error;
    }

    globalThis._pizzaHubMongoConnectPromise = undefined;
    await ensureMongoConnected();

    session = await auth.api.getSession({
      headers: await headers(),
    });
  }

  if (!session?.user) {
    return null;
  }

  if (session.user.isBlocked) {
    redirect("/blocked");
  }

  return session.user;
};

export default getCurrentUser;