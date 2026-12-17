"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Store,
  Pizza,
  ClipboardList,
  CheckCircle,
  Clock,
  Crown,
  ArrowUpRight,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const VendorDashboard = ({ userName }) => {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      if (!token) {
        throw new Error("Authentication token not found. Please sign in again.");
      }

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [statsRes, ordersRes] = await Promise.all([
        fetch(`${API_URL}/api/vendor/dashboard-stats`, { headers }),
        fetch(`${API_URL}/api/vendor/orders`, { headers }),
      ]);

      const statsData = await statsRes.json();
      const ordersData = await ordersRes.json();

      if (!statsRes.ok || !ordersRes.ok) {
        throw new Error(
          statsData.message || ordersData.message || "Failed to load dashboard",
        );
      }

      setStats(statsData.stats);
      setOrders(ordersData.orders || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const statCards = [
    {
      title: "Total Menu Items",
      value: stats?.totalMenuItems ?? 0,
      icon: Pizza,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Active Menu Items",
      value: stats?.activeMenuItems ?? 0,
      icon: Store,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Pending Orders",
      value: stats?.pendingOrders ?? 0,
      icon: Clock,
      color: "bg-yellow-100 text-yellow-700",
    },
    {
      title: "Accepted Orders",
      value: stats?.acceptedOrders ?? 0,
      icon: CheckCircle,
      color: "bg-blue-100 text-blue-600",
    },
  ];
    const orderChartData = [
    { name: "Pending", value: stats?.pendingOrders ?? 0 },
    { name: "Accepted", value: stats?.acceptedOrders ?? 0 },
    { name: "Rejected", value: stats?.rejectedOrders ?? 0 },
  ];

  const menuChartData = [
    {
      name: "Menu Items",
      Total: stats?.totalMenuItems ?? 0,
      Active: stats?.activeMenuItems ?? 0,
      Pending: stats?.pendingMenuItems ?? 0,
    },
  ];

  const orderColors = ["#eab308", "#16a34a", "#dc2626"];

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#fffaf2]">
        <LoaderCircle className="animate-spin text-[#e74725]" size={36} />
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#fffaf2] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-[#29211d] p-6 text-white md:p-9">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-orange-200">
                VENDOR DASHBOARD
              </p>
              <h1 className="mt-2 text-3xl font-bold">
                Welcome, {userName || "Vendor"}!
              </h1>
              <p className="mt-2 text-sm text-orange-100">
                Manage your restaurant, menu and customer orders.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full bg-white/10 px-4 py-2 text-sm">
              <Crown size={17} className="text-yellow-300" />
              <span className="capitalize">
                {stats?.subscriptionPlan || "free"} Plan
              </span>
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <p>{error}</p>
            <button
              onClick={loadDashboard}
              className="mt-2 inline-flex items-center gap-2 font-semibold"
            >
              <RefreshCw size={15} /> Try Again
            </button>
          </div>
        )}


        {/* Vendor Dashboard Charts */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          {/* Order Status Pie Chart */}
          <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#29211d]">
              Order Status Overview
            </h2>

            <p className="mt-1 text-sm text-[#76685f]">
              Overview of your customer orders.
            </p>

            {orderChartData.every((item) => item.value === 0) ? (
              <div className="flex h-[280px] items-center justify-center text-sm text-gray-500">
                No order data available yet.
              </div>
            ) : (
              <div className="mt-5 h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={orderChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      outerRadius={85}
                      paddingAngle={4}
                      label
                    >
                      {orderChartData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={orderColors[index]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                    <Legend verticalAlign="bottom" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Menu Performance Bar Chart */}
          <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#29211d]">
              Menu Performance
            </h2>

            <p className="mt-1 text-sm text-[#76685f]">
              Overview of your menu item status.
            </p>

            {menuChartData[0].Total === 0 ? (
              <div className="flex h-[280px] items-center justify-center text-sm text-gray-500">
                No menu data available yet.
              </div>
            ) : (
              <div className="mt-5 h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={menuChartData}
                    margin={{ top: 20, right: 10, left: -15, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Legend />

                    <Bar
                      dataKey="Total"
                      fill="#e74725"
                      radius={[6, 6, 0, 0]}
                    />
                    <Bar
                      dataKey="Active"
                      fill="#16a34a"
                      radius={[6, 6, 0, 0]}
                    />
                    <Bar
                      dataKey="Pending"
                      fill="#eab308"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>


        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${card.color}`}>
                    <Icon size={22} />
                  </div>
                  <ArrowUpRight className="text-gray-400" size={19} />
                </div>

                <p className="mt-5 text-sm text-[#76685f]">{card.title}</p>
                <h2 className="mt-1 text-3xl font-bold text-[#29211d]">
                  {card.value}
                </h2>
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-orange-100 bg-white p-6 lg:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#29211d]">
                  Recent Customer Orders
                </h2>
                <p className="mt-1 text-sm text-[#76685f]">
                  Latest orders received by your restaurant.
                </p>
              </div>

              <Link
                href="/dashboard/vendor/orders"
                className="text-sm font-semibold text-[#e74725] hover:underline"
              >
                View All
              </Link>
            </div>

            {orders.length === 0 ? (
              <div className="py-12 text-center text-sm text-gray-500">
                No customer orders yet.
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {orders.slice(0, 5).map((order) => (
                  <div
                    key={order._id}
                    className="flex flex-col justify-between gap-3 rounded-xl bg-[#fffaf2] p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-semibold text-[#29211d]">
                        {order.itemInfo?.itemName || "Pizza Order"}
                      </h3>
                      <p className="mt-1 text-sm text-[#76685f]">
                        {order.customerInfo?.name || "Customer"} · BDT{" "}
                        {order.itemInfo?.price ?? 0}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        order.status === "accepted"
                          ? "bg-green-100 text-green-700"
                          : order.status === "rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#fce9dc] p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white p-3 text-[#e74725]">
                <Crown size={24} />
              </div>
              <div>
                <h2 className="font-bold text-[#29211d]">
                  Your Subscription
                </h2>
                <p className="text-sm capitalize text-[#76685f]">
                  {stats?.subscriptionPlan || "free"} Plan
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-6 text-[#51443d]">
              {stats?.subscriptionPlan === "premium"
                ? "You are enjoying Premium features and unlimited active menu items."
                : "Your Free plan allows up to 3 active menu items. Upgrade to Premium for more."}
            </p>

            {stats?.subscriptionPlan !== "premium" && (
              <Link
                href="/dashboard/vendor/subscription"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#e74725] px-5 py-3 text-sm font-semibold text-white hover:bg-[#cf3519]"
              >
                Upgrade to Premium <ArrowUpRight size={17} />
              </Link>
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/dashboard/vendor/menu"
            className="flex items-center justify-between rounded-2xl border border-orange-100 bg-white p-5 transition hover:border-[#e74725]"
          >
            <div>
              <h3 className="font-bold text-[#29211d]">Manage My Menu</h3>
              <p className="mt-1 text-sm text-[#76685f]">
                Add, update and manage your pizza items.
              </p>
            </div>
            <Pizza className="text-[#e74725]" size={25} />
          </Link>

          <Link
            href="/dashboard/vendor/orders"
            className="flex items-center justify-between rounded-2xl border border-orange-100 bg-white p-5 transition hover:border-[#e74725]"
          >
            <div>
              <h3 className="font-bold text-[#29211d]">Manage Orders</h3>
              <p className="mt-1 text-sm text-[#76685f]">
                Review and respond to customer orders.
              </p>
            </div>
            <ClipboardList className="text-[#e74725]" size={25} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default VendorDashboard;
