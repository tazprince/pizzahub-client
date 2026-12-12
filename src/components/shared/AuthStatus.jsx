"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  LogIn,
  LogOut,
  UserRound,
  LayoutDashboard,
} from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const AuthStatus = () => {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const handleSignOut = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      toast.error("Sign out failed");
      return;
    }

    toast.success("Signed out successfully");
    router.push("/");
    router.refresh();
  };

  if (isPending) {
    return (
      <div className="h-10 w-24 animate-pulse rounded-xl bg-orange-100" />
    );
  }

  if (!session?.user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/sign-in"
          className="flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold text-[#29211d] transition hover:bg-orange-100"
        >
          <LogIn size={17} />
          Sign In
        </Link>

        <Link
          href="/sign-up"
          className="flex items-center gap-2 rounded-full bg-[#e74725] px-6 py-2.5 font-semibold text-white shadow-md transition hover:bg-[#c93619]"
        >
          Get Started
          <ArrowRight size={17} />
        </Link>
      </div>
    );
  }

  const user = session.user;

  return (
    <div className="flex items-center gap-3">
      <div className="hidden text-right sm:block">
        <p className="text-sm font-bold text-[#29211d]">
          {user.name}
        </p>

        <p className="text-xs capitalize text-[#51443d]">
          {user.role || "customer"}
        </p>
      </div>

      {user.image ? (
        <img
          src={user.image}
          alt={user.name}
          className="h-10 w-10 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-[#e74725]">
          <UserRound size={20} />
        </div>
      )}

      {/* Dashboard Link */}
      <Link
        href="/dashboard"
        className="flex items-center gap-2 rounded-xl border border-orange-100 px-3 py-2 text-sm font-semibold text-[#29211d] hover:bg-orange-50"
      >
        <LayoutDashboard size={17} />
        <span className="hidden sm:inline">Dashboard</span>
      </Link>

      <button
        onClick={handleSignOut}
        className="flex items-center gap-2 rounded-xl border border-orange-100 px-3 py-2 text-sm font-semibold text-[#e74725] hover:bg-orange-50"
      >
        <LogOut size={17} />
        <span className="hidden sm:inline">Sign Out</span>
      </button>
    </div>
  );
};

export default AuthStatus;
