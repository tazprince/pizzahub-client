
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  LogIn,
  LogOut,
  UserRound,
  LayoutDashboard,
  Settings,
  ChevronDown,
} from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const AuthStatus = () => {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleSignOut = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      toast.error("Sign out failed");
      return;
    }

    setIsOpen(false);
    toast.success("Signed out successfully");
    router.push("/");
    router.refresh();
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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

  const dashboardLink =
    user.role === "admin"
      ? "/dashboard/admin"
      : user.role === "vendor"
        ? "/dashboard/vendor"
        : "/dashboard/customer";

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full border border-orange-100 bg-white p-1.5 pr-3 transition hover:bg-orange-50"
      >
        {user.image ? (
          <img
            src={user.image}
            alt={user.name || "Profile"}
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-[#e74725]">
            <UserRound size={20} />
          </div>
        )}

        <span className="hidden max-w-28 truncate text-sm font-bold text-[#29211d] sm:block">
          {user.name}
        </span>

        <ChevronDown
          size={17}
          className={`text-[#51443d] transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-14 z-50 w-64 overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-xl">
          {/* User Information */}
          <div className="border-b border-orange-100 bg-[#fffaf2] px-5 py-4">
            <p className="truncate font-bold text-[#29211d]">
              {user.name}
            </p>

            <p className="truncate text-xs text-[#51443d]">
              {user.email}
            </p>

            <span className="mt-2 inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold capitalize text-[#e74725]">
              {user.role || "customer"}
            </span>
          </div>

          {/* Menu Links */}
          <div className="p-2">
            <Link
              href={dashboardLink}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#29211d] transition hover:bg-orange-50 hover:text-[#e74725]"
            >
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <Link
              href="/dashboard/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#29211d] transition hover:bg-orange-50 hover:text-[#e74725]"
            >
              <Settings size={18} />
              Profile Settings
            </Link>

            <hr className="my-2 border-orange-100" />

            <button
              onClick={handleSignOut}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthStatus;
