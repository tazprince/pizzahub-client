"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import {
  Users,
  Store,
  UserRound,
  Pizza,
  ShoppingBag,
  Clock,
  CheckCircle,
  XCircle,
  ShieldAlert,
  RefreshCw,
  ArrowRight,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const AdminDashboard = ({ userName }) => {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const res = await fetch(`${API_URL}/api/admin/dashboard-stats`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to load dashboard");
      }

      setStats(result.stats || result.data || {});
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "bg-orange-50 text-[#e74725]",
    },
    {
      title: "Total Vendors",
      value: stats.totalVendors,
      icon: Store,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Customers",
      value: stats.totalCustomers,
      icon: UserRound,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Blocked Users",
      value: stats.blockedUsers,
      icon: ShieldAlert,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Total Menu Items",
      value: stats.totalMenuItems,
      icon: Pizza,
      color: "bg-orange-50 text-[#e74725]",
    },
    {
      title: "Pending Approvals",
      value: stats.pendingMenuItems,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Approved Items",
      value: stats.approvedMenuItems,
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Rejected Items",
      value: stats.rejectedMenuItems,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: ShoppingBag,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending Orders",
      value: stats.pendingOrders,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Accepted Orders",
      value: stats.acceptedOrders,
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Rejected Orders",
      value: stats.rejectedOrders,
      icon: XCircle,
      color: "bg-red-50 text-red-600",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#e74725]">
            Administration
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#29211d]">
            Welcome, {userName || "Admin"}!
          </h1>

          <p className="mt-2 text-[#75665d]">
            Monitor and manage your PizzaHub platform.
          </p>
        </div>

        <button
          onClick={fetchStats}
          className="flex items-center justify-center gap-2 rounded-xl border border-orange-200 px-4 py-3 text-sm font-semibold text-[#51443d] hover:bg-orange-50"
        >
          <RefreshCw size={16} />
          Refresh Statistics
        </button>
      </div>

      {loading ? (
        <div className="py-24 text-center text-[#75665d]">
          Loading admin dashboard...
        </div>
      ) : (
        <>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-[#75665d]">
                      {card.title}
                    </p>

                    <div className={`rounded-xl p-3 ${card.color}`}>
                      <Icon size={21} />
                    </div>
                  </div>

                  <p className="mt-4 text-3xl font-bold text-[#29211d]">
                    {card.value ?? 0}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-orange-100 bg-white p-6">
            <h2 className="text-xl font-bold text-[#29211d]">
              Quick Management
            </h2>

            <p className="mt-2 text-sm text-[#75665d]">
              Review vendor submissions and manage the platform.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/dashboard/admin/menu"
                className="inline-flex items-center gap-2 rounded-xl bg-[#e74725] px-5 py-3 text-sm font-semibold text-white hover:bg-[#c93619]"
              >
                Manage Menu Items
                <ArrowRight size={17} />
              </Link>

               {/* Manage Users Link */}
              <Link
                href="/dashboard/admin/users"
                className="inline-flex items-center gap-2 rounded-xl border border-orange-200 px-5 py-3 text-sm font-semibold text-[#51443d] hover:bg-orange-50"
              >
                Manage Users
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default AdminDashboard;