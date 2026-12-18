"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, XCircle, LoaderCircle } from "lucide-react";
import { checkoutVerify } from "@/lib/payment";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState(
    "Verifying your payment..."
  );

  useEffect(() => {
    const verifyPayment = async () => {
      if (!sessionId) {
        setStatus("error");
        setMessage("Payment Session ID is missing.");
        return;
      }

      try {
        const result = await checkoutVerify(sessionId);

        if (result.success) {
          setStatus("success");
          setMessage(
            "Your Premium Lifetime subscription is now active!"
          );
        } else {
          setStatus("error");
          setMessage(
            result.message || "Payment verification failed."
          );
        }
      } catch (error) {
        setStatus("error");
        setMessage(
          error.message || "Something went wrong."
        );
      }
    };

    verifyPayment();
  }, [sessionId]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">

        {status === "loading" && (
          <>
            <LoaderCircle className="mx-auto h-16 w-16 animate-spin text-orange-500" />

            <h1 className="mt-5 text-2xl font-bold">
              Verifying Payment
            </h1>

            <p className="mt-3 text-gray-500">
              Please wait while we verify your Stripe payment.
            </p>
          </>
        )}

        {status === "success" && (
          <>
            <CheckCircle className="mx-auto h-16 w-16 text-green-500" />

            <h1 className="mt-5 text-2xl font-bold text-gray-900">
              Payment Successful!
            </h1>

            <p className="mt-3 text-gray-500">
              {message}
            </p>

            <p className="mt-4 font-semibold text-green-600">
              Premium Lifetime Plan
            </p>

            <Link
              href="/dashboard/vendor/subscription"
              className="mt-6 inline-block rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
            >
              View Subscription
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <XCircle className="mx-auto h-16 w-16 text-red-500" />

            <h1 className="mt-5 text-2xl font-bold text-gray-900">
              Verification Failed
            </h1>

            <p className="mt-3 text-gray-500">
              {message}
            </p>

            <Link
              href="/dashboard/vendor/subscription"
              className="mt-6 inline-block rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white hover:bg-gray-700"
            >
              Back to Subscription
            </Link>
          </>
        )}

      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <LoaderCircle className="h-10 w-10 animate-spin" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
