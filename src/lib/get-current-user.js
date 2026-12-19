import { ensureMongoConnected, getAuthInstance, resetMongoCache } from "@/lib/auth";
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

  try {
    await ensureMongoConnected();
    const authInstance = await getAuthInstance();
    const session = await authInstance.api.getSession({
      headers: reqHeaders,
    });

    if (!session?.user) return null;
    if (session.user.isBlocked) redirect("/blocked");
    return session.user;
  } catch (error) {
    if (!isTopologyClosedError(error)) {
      throw error;
    }

    resetMongoCache();
    await ensureMongoConnected();
    const freshAuth = await getAuthInstance();
    const session = await freshAuth.api.getSession({
      headers: reqHeaders,
    });

    if (!session?.user) return null;
    if (session.user.isBlocked) redirect("/blocked");
    return session.user;
  }
};

export default getCurrentUser;