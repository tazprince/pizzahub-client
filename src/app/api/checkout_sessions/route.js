import { NextResponse } from "next/server";

const rawBaseUrl = process.env.NEXT_PUBLIC_API_URL;
const BASE_URL = rawBaseUrl ? rawBaseUrl.replace(/\/+$/, "") : "";

export async function POST(request) {
  try {
    if (!BASE_URL) {
      return NextResponse.json(
        { message: "NEXT_PUBLIC_API_URL is not configured" },
        { status: 500 }
      );
    }

    const authorization = request.headers.get("authorization");

    if (!authorization) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const rawBody = await request.text();

    const response = await fetch(
      `${BASE_URL}/api/vendor/create-checkout-session`,
      {
        method: "POST",
        headers: {
          Authorization: authorization,
          "Content-Type": "application/json",
        },
        body: rawBody || undefined,
        cache: "no-store",
      }
    );

    const text = await response.text();
    let data;
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { message: text || "Invalid response from backend" };
    }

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