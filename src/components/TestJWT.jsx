
"use client";

import { authClient } from "@/lib/auth-client";

const TestJWT = () => {
  const testAPI = async () => {
    const { data, error } = await authClient.token();

    if (error) {
      console.log("Token Error:", error);
      return;
    }

    console.log("JWT Token:", data.token);

    const res = await fetch("http://localhost:8000/api/profile", {
      headers: {
        Authorization: `Bearer ${data.token}`,
      },
    });

    const result = await res.json();

    console.log("Backend Response:", result);
  };

  return (
    <button onClick={testAPI}>
      Test JWT API
    </button>
  );
};

export default TestJWT;
