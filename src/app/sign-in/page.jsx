"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Pizza, LogIn } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const SignInPage = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await authClient.signIn.email({
        email: formData.email,
        password: formData.password,
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Invalid email or password");
        return;
      }

      toast.success("Login successful!");
      router.push("/");
      router.refresh();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch (error) {
      toast.error("Google login failed");
      setGoogleLoading(false);
    }
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-orange-100 bg-white p-7 shadow-xl shadow-orange-100/40 sm:p-10">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e74725] text-white">
            <Pizza size={32} />
          </div>

          <h1 className="text-3xl font-bold text-[#29211d]">
            Welcome Back!
          </h1>

          <p className="mt-2 text-sm text-[#51443d]">
            Sign in to continue to PizzaHub.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#29211d]">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              required
              className="w-full rounded-xl border border-orange-100 px-4 py-3 outline-none focus:border-[#e74725]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#29211d]">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full rounded-xl border border-orange-100 px-4 py-3 outline-none focus:border-[#e74725]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#e74725] py-3.5 font-semibold text-white transition hover:bg-[#c93619] disabled:opacity-60"
          >
            <LogIn size={18} />
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-orange-100" />
          <span className="text-xs text-[#51443d]">OR CONTINUE WITH</span>
          <div className="h-px flex-1 bg-orange-100" />
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={googleLoading}
          className="w-full rounded-xl border border-orange-100 py-3 font-semibold text-[#29211d] transition hover:bg-[#fffaf2] disabled:opacity-60"
        >
          {googleLoading ? "Redirecting..." : "Continue with Google"}
        </button>

        <p className="mt-6 text-center text-sm text-[#51443d]">
          Don&apos;t have an account?{" "}
          <Link
            href="/sign-up"
            className="font-bold text-[#e74725] hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>
    </section>
  );
};

export default SignInPage;