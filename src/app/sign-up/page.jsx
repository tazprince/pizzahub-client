"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Pizza, UserPlus } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const SignUpPage = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    image: "",
    role: "customer",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleGoogleSignUp = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch (error) {
      toast.error("Google signup failed. Please try again.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    if (
      formData.password.length < 6 ||
      !/[A-Z]/.test(formData.password) ||
      !/[a-z]/.test(formData.password)
    ) {
      return toast.error(
        "Password needs 6 characters, uppercase and lowercase letters",
      );
    }

    setLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        image: formData.image || undefined,
        role: formData.role,
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Signup failed");
        return;
      }

      toast.success("Account created successfully!");
      router.push("/");
      router.refresh();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-orange-100 bg-white p-7 shadow-xl shadow-orange-100/40 sm:p-10">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e74725] text-white">
            <Pizza size={32} />
          </div>

          <h1 className="text-3xl font-bold text-[#29211d]">Create Account</h1>

          <p className="mt-2 text-sm text-[#51443d]">
            Join PizzaHub and enjoy delicious pizza!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#29211d]">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full rounded-xl border border-orange-100 px-4 py-3 outline-none focus:border-[#e74725]"
            />
          </div>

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
              Profile Image URL (Optional)
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-xl border border-orange-100 px-4 py-3 outline-none focus:border-[#e74725]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#29211d]">
              Account Type
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full rounded-xl border border-orange-100 bg-white px-4 py-3 outline-none focus:border-[#e74725]"
            >
              <option value="customer">Customer</option>
              <option value="vendor">Vendor / Restaurant Owner</option>
            </select>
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
              placeholder="Create a password"
              required
              className="w-full rounded-xl border border-orange-100 px-4 py-3 outline-none focus:border-[#e74725]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#29211d]">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              required
              className="w-full rounded-xl border border-orange-100 px-4 py-3 outline-none focus:border-[#e74725]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#e74725] py-3.5 font-semibold text-white transition hover:bg-[#c93619] disabled:opacity-60"
          >
            <UserPlus size={18} />
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-orange-100"></div>
          <span className="text-sm text-gray-400">OR</span>
          <div className="h-px flex-1 bg-orange-100"></div>
        </div>

        <button
          type="button"
          onClick={handleGoogleSignUp}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-orange-100 py-3.5 font-semibold text-[#29211d] transition hover:bg-orange-50"
        >
          <img
            src="https://www.google.com/favicon.ico"
            alt="Google"
            className="h-5 w-5"
          />
          Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-[#51443d]">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-bold text-[#e74725] hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </section>
  );
};

export default SignUpPage;
