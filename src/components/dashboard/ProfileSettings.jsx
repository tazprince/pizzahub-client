
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-hot-toast";
import { UserRound, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const ProfileSettings = ({ user }) => {
  const router = useRouter();

  const [name, setName] = useState(user.name || "");
  const [image, setImage] = useState(user.image || "");
  const [businessName, setBusinessName] = useState(
    user.businessName || ""
  );
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const res = await fetch(`${API_URL}/api/profile`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          image,
          businessName,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Profile update failed");
      }

      toast.success(result.message || "Profile updated successfully");
      router.refresh();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fffaf2] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#76675e] transition hover:text-[#e74725]"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-[#e74725]">
            <UserRound size={17} />
            ACCOUNT SETTINGS
          </div>

          <h1 className="text-3xl font-extrabold text-[#29211d]">
            Profile Settings
          </h1>

          <p className="mt-2 text-[#76675e]">
            Manage your personal information and profile details.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="mb-8 flex flex-col items-center">
            <img
              src={
                image ||
                "https://ui-avatars.com/api/?name=User"
              }
              alt="Profile"
              className="h-24 w-24 rounded-full border-4 border-orange-50 object-cover"
            />

            <p className="mt-3 font-bold text-[#29211d]">
              {user.email}
            </p>

            <span className="mt-1 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold capitalize text-[#e74725]">
              {user.role}
            </span>
          </div>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#51443d]">
                Full Name
              </label>

              <input
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-orange-100 px-4 py-3 text-[#29211d] outline-none transition focus:border-[#e74725]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#51443d]">
                Email Address
              </label>

              <input
                type="email"
                value={user.email || ""}
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-orange-100 bg-gray-50 px-4 py-3 text-gray-500"
              />

              <p className="mt-1 text-xs text-gray-400">
                Email address cannot be changed here.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#51443d]">
                Profile Image URL
              </label>

              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://example.com/profile.jpg"
                className="w-full rounded-xl border border-orange-100 px-4 py-3 text-[#29211d] outline-none transition focus:border-[#e74725]"
              />
            </div>

            {user.role === "vendor" && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#51443d]">
                  Business Name
                </label>

                <input
                  type="text"
                  required
                  minLength={2}
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Enter your restaurant name"
                  className="w-full rounded-xl border border-orange-100 px-4 py-3 text-[#29211d] outline-none transition focus:border-[#e74725]"
                />
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={saving}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#e74725] px-5 py-3.5 font-bold text-white transition hover:bg-[#c93619] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileSettings;
