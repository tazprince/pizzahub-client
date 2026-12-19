import { auth, ensureMongoConnected, resetMongoCache } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

function isTopologyClosedError(error) {
  const msg = String(error?.message || error?.cause?.message || "");
  return (
    error?.name === "MongoTopologyClosedError" ||
    error?.cause?.name === "MongoTopologyClosedError" ||
    msg.includes("Topology is closed")
  );
}

const getCurrentUser = async () => {
  const reqHeaders = await headers();
  await ensureMongoConnected();

  let session;
  try {
    session = await auth.api.getSession({
      headers: reqHeaders,
    });
  } catch (error) {
    if (!isTopologyClosedError(error)) {
      throw error;
    }

    resetMongoCache();
    await ensureMongoConnected();

    session = await auth.api.getSession({
      headers: reqHeaders,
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