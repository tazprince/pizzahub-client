"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import {
  ShoppingBag,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  Pizza,
  RefreshCw,
} from "lucide-react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const CustomerDashboard = ({ userName }) => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    acceptedOrders: 0,
    rejectedOrders: 0,
    cancelledOrders: 0,
  });

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [statsRes, ordersRes] = await Promise.all([
        fetch(`${API_URL}/api/customer/dashboard-stats`, { headers }),
        fetch(`${API_URL}/api/customer/orders`, { headers }),
      ]);

      const statsResult = await statsRes.json();
      const ordersResult = await ordersRes.json();

      if (!statsRes.ok) {
        throw new Error(statsResult.message || "Failed to load statistics");
      }

      if (!ordersRes.ok) {
        throw new Error(ordersResult.message || "Failed to load orders");
      }

      const dashboardStats =
        statsResult.stats || statsResult.data || statsResult;

      setStats({
        totalOrders: dashboardStats.totalOrders || 0,
        pendingOrders: dashboardStats.pendingOrders || 0,
        acceptedOrders: dashboardStats.acceptedOrders || 0,
        rejectedOrders: dashboardStats.rejectedOrders || 0,
        cancelledOrders: dashboardStats.cancelledOrders || 0,
      });

      const customerOrders = Array.isArray(ordersResult)
        ? ordersResult
        : ordersResult.orders || ordersResult.data || [];

      setOrders(customerOrders.slice(0, 5));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const statCards = [
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: ShoppingBag,
      color: "bg-orange-50 text-[#e74725]",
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
  const orderChartData = [
    { name: "Pending", value: stats.pendingOrders },
    { name: "Accepted", value: stats.acceptedOrders },
    { name: "Rejected", value: stats.rejectedOrders },
    { name: "Cancelled", value: stats.cancelledOrders },
  ];

  const orderColors = ["#eab308", "#16a34a", "#dc2626", "#9ca3af"];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#e74725]">
            Customer Dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#29211d]">
            Welcome back, {userName || "Customer"}!
          </h1>

          <p className="mt-2 text-[#75665d]">
            Keep track of your delicious pizza orders.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={fetchDashboard}
            className="flex items-center gap-2 rounded-xl border border-orange-200 px-4 py-3 text-sm font-semibold text-[#51443d] hover:bg-orange-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <Link
            href="/menu"
            className="flex items-center gap-2 rounded-xl bg-[#e74725] px-5 py-3 text-sm font-semibold text-white hover:bg-[#c93619]"
          >
            <Pizza size={17} />
            Browse Menu
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-[#75665d]">
          Loading dashboard...
        </div>
      ) : (
        <>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {statCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-[#75665d]">
                      {card.title}
                    </p>

                    <div className={`rounded-xl p-3 ${card.color}`}>
                      <Icon size={21} />
                    </div>
                  </div>

                  <p className="mt-4 text-3xl font-bold text-[#29211d]">
                    {card.value}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-orange-100 bg-white">
            {/* Customer Order Analytics */}
            <div className="mt-8 rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#29211d]">
                Order Status Overview
              </h2>

              <p className="mt-1 text-sm text-[#75665d]">
                Track the status of all your pizza orders.
              </p>

              {orderChartData.every((item) => item.value === 0) ? (
                <div className="flex h-[300px] items-center justify-center text-sm text-gray-500">
                  No order data available yet.
                </div>
              ) : (
                <div className="mt-5 h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={orderChartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="45%"
                        outerRadius={100}
                        paddingAngle={4}
                        label
                      >
                        {orderChartData.map((entry, index) => (
                          <Cell key={entry.name} fill={orderColors[index]} />
                        ))}
                      </Pie>

                      <Tooltip />
                      <Legend verticalAlign="bottom" />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 border-b border-orange-100 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <h2 className="text-xl font-bold text-[#29211d]">
                  Recent Orders
                </h2>
                <p className="mt-1 text-sm text-[#75665d]">
                  Your latest pizza orders.
                </p>
              </div>

              <Link
                href="/dashboard/customer/orders"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#e74725] hover:underline"
              >
                View All Orders <ArrowRight size={16} />
              </Link>
            </div>

            {orders.length === 0 ? (
              <div className="px-5 py-14 text-center">
                <ShoppingBag className="mx-auto text-[#e74725]" size={38} />
                <h3 className="mt-3 font-bold text-[#29211d]">No orders yet</h3>
                <p className="mt-1 text-sm text-[#75665d]">
                  Explore our menu and order your favorite pizza.
                </p>

                <Link
                  href="/menu"
                  className="mt-5 inline-flex rounded-xl bg-[#e74725] px-5 py-3 text-sm font-semibold text-white hover:bg-[#c93619]"
                >
                  Explore Menu
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-orange-100">
                {orders.map((order) => (
                  <div
                    key={order._id}
                    className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-bold text-[#29211d]">
                        {order.itemInfo?.itemName || "Pizza Order"}
                      </h3>

                      <p className="mt-1 text-sm text-[#75665d]">
                        Delivery:{" "}
                        {order.deliveryDate
                          ? new Date(order.deliveryDate).toLocaleDateString()
                          : "Not specified"}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                          order.status === "accepted"
                            ? "bg-green-100 text-green-700"
                            : order.status === "pending"
                              ? "bg-amber-100 text-amber-700"
                              : order.status === "rejected"
                                ? "bg-red-100 text-red-700"
                                : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {order.status}
                      </span>

                      <span className="font-bold text-[#e74725]">
                        ৳{order.itemInfo?.price || 0}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default CustomerDashboard;
