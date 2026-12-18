
"use client";

import { useState } from "react";
import { Crown, Check, Zap, LoaderCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function SubscriptionPage() {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const userId = user?.id;
  const userEmail = user?.email;

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Start Stripe Checkout
  const handleUpgrade = async () => {
    try {
      setIsLoading(true);
      setError("");

      if (!userId) {
        throw new Error("Please sign in to upgrade your plan.");
      }

      // Get logged-in user's JWT token
      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      if (!token) {
        throw new Error("Authentication failed. Please sign in again.");
      }

      // Request Checkout Session from Backend through Next.js API
      const res = await fetch("/api/checkout_sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({}),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Unable to start Stripe Checkout."
        );
      }

      if (!data.url) {
        throw new Error("Stripe Checkout URL was not returned.");
      }

      // Redirect to Stripe Checkout
      window.location.href = data.url;
    } catch (error) {
      setError(error.message || "Something went wrong.");
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Subscription Plans
        </h1>

        <p className="mt-2 text-gray-500">
          Choose the best plan for your restaurant.
        </p>

        {!isPending && userId && (
          <p className="mt-2 text-sm text-gray-500">
            Logged in as: {userEmail}
          </p>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Free Plan */}
        <div className="rounded-2xl border p-6">
          <h2 className="text-xl font-bold">Free Plan</h2>

          <h3 className="mt-4 text-4xl font-bold">$0</h3>

          <p className="mt-2 text-sm text-gray-500">
            Free forever
          </p>

          <div className="my-6 space-y-4">
            <p className="flex gap-2">
              <Check size={18} className="text-green-600" />
              Maximum 3 active menu items
            </p>

            <p className="flex gap-2">
              <Check size={18} className="text-green-600" />
              Basic vendor dashboard
            </p>

            <p className="flex gap-2">
              <Check size={18} className="text-green-600" />
              Standard listing
            </p>
          </div>

          <button
            disabled
            className="w-full rounded-lg bg-gray-200 px-4 py-3 text-gray-600"
          >
            Free Plan
          </button>
        </div>

        {/* Premium Plan */}
        <div className="rounded-2xl border-2 border-green-600 p-6">
          <div className="flex items-center gap-2">
            <Crown className="text-green-600" />
            <h2 className="text-xl font-bold">Premium Plan</h2>
          </div>

          <h3 className="mt-4 text-4xl font-bold">$10</h3>

          <p className="mt-2 text-sm text-gray-500">
            One-time payment · Lifetime access
          </p>

          <div className="my-6 space-y-4">
            <p className="flex gap-2">
              <Check size={18} className="text-green-600" />
              Unlimited active menu items
            </p>

            <p className="flex gap-2">
              <Check size={18} className="text-green-600" />
              Premium vendor badge
            </p>

            <p className="flex gap-2">
              <Check size={18} className="text-green-600" />
              Featured placement
            </p>
          </div>

          <button
            onClick={handleUpgrade}
            disabled={isLoading || isPending || !userId}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Redirecting to Checkout...
              </>
            ) : (
              <>
                <Zap size={18} />
                Upgrade to Premium
              </>
            )}
          </button>

          {error && (
            <p className="mt-3 text-center text-sm text-red-600">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
