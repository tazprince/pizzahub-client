"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import {
  Package,
  CalendarDays,
  MapPin,
  XCircle,
  RefreshCw,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const CustomerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const res = await fetch(`${API_URL}/api/customer/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to load orders");
      }

      setOrders(
        Array.isArray(result)
          ? result
          : result.orders || result.data || []
      );
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancel = async (orderId) => {
    try {
      setCancellingId(orderId);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const res = await fetch(`${API_URL}/api/orders/${orderId}/cancel`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to cancel order");
      }

      toast.success("Order cancelled successfully");
      await fetchOrders();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setCancellingId(null);
    }
  };

  const statusStyle = {
    pending: "bg-amber-100 text-amber-700",
    accepted: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
    cancelled: "bg-gray-100 text-gray-600",
  };

  if (loading) {
    return (
      <div className="py-24 text-center text-[#75665d]">
        Loading your orders...
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#e74725]">
            Customer Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#29211d]">
            My Orders
          </h1>
          <p className="mt-2 text-[#75665d]">
            Track and manage your pizza orders.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          className="flex items-center justify-center gap-2 rounded-xl border border-orange-200 px-4 py-3 text-sm font-semibold text-[#51443d] hover:bg-orange-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-orange-100 bg-white p-14 text-center">
          <Package className="mx-auto text-[#e74725]" size={42} />
          <h2 className="mt-4 text-xl font-bold text-[#29211d]">
            No orders yet
          </h2>
          <p className="mt-2 text-sm text-[#75665d]">
            Your pizza orders will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5">
          {orders.map((order) => (
            <div
              key={order._id}
              className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                      statusStyle[order.status] || "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {order.status}
                  </span>

                  <h2 className="mt-3 text-xl font-bold text-[#29211d]">
                    {order.itemInfo?.itemName || "Pizza Order"}
                  </h2>

                  <p className="mt-1 text-sm text-[#75665d]">
                    Vendor:{" "}
                    {order.vendor?.businessName ||
                      order.vendor?.name ||
                      "PizzaHub Vendor"}
                  </p>
                </div>

                <p className="text-xl font-bold text-[#e74725]">
                  ৳{order.itemInfo?.price || 0}
                </p>
              </div>

              <div className="mt-5 grid gap-3 border-t border-orange-100 pt-5 sm:grid-cols-2">
                <p className="flex items-center gap-2 text-sm text-[#51443d]">
                  <CalendarDays size={17} className="text-[#e74725]" />
                  Delivery:{" "}
                  {order.deliveryDate
                    ? new Date(order.deliveryDate).toLocaleDateString()
                    : "Not specified"}
                </p>

                <p className="flex items-center gap-2 text-sm text-[#51443d]">
                  <MapPin size={17} className="text-[#e74725]" />
                  {order.deliveryAddress}
                </p>
              </div>

              {order.customerMessage && (
                <p className="mt-4 text-sm text-[#75665d]">
                  Message: {order.customerMessage}
                </p>
              )}

              {order.status === "pending" && (
                <button
                  disabled={cancellingId === order._id}
                  onClick={() => handleCancel(order._id)}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                >
                  <XCircle size={17} />
                  {cancellingId === order._id
                    ? "Cancelling..."
                    : "Cancel Order"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default CustomerOrders;