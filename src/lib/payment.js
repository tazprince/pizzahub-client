import { authClient } from "@/lib/auth-client";

const BASE_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

// Get logged-in user's JWT token
const getToken = async () => {
  const result = await authClient.token();
  const token = result.data?.token;

  if (!token) {
    throw new Error("Please sign in again.");
  }

  return token;
};

// Verify Stripe payment from Backend
export const checkoutVerify = async (session_id) => {
  if (!session_id) {
    throw new Error("Stripe Session ID is missing.");
  }

  const token = await getToken();

  const res = await fetch(
    `${BASE_URL}/api/vendor/verify-payment`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ session_id }),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(
      data.message || "Payment verification failed."
    );
  }

  return data;
};
