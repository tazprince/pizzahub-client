import { NextResponse } from "next/server";

const BASE_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

export async function POST(request) {
  try {
    const authorization = request.headers.get("authorization");

    if (!authorization) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/vendor/create-checkout-session`,
      {
        method: "POST",
        headers: {
          Authorization: authorization,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Checkout Session Error:", error);

    return NextResponse.json(
      { message: "Checkout request failed" },
      { status: 500 }
    );
  }
}