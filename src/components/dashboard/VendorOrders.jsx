"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import {
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  CalendarDays,
  Package,
  RefreshCw,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const VendorOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [filter, setFilter] = useState("all");

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const res = await fetch(`${API_URL}/api/vendor/orders`, {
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

  const handleStatus = async (orderId, status) => {
    try {
      setUpdatingId(orderId);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const res = await fetch(
        `${API_URL}/api/vendor/orders/${orderId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to update order");
      }

      toast.success(`Order ${status} successfully`);
      await fetchOrders();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders =
    filter === "all"
      ? orders
      : orders.filter((order) => order.status === filter);

  const getStatusStyle = (status) => {
    const styles = {
      pending: "bg-amber-100 text-amber-700",
      accepted: "bg-green-100 text-green-700",
      rejected: "bg-red-100 text-red-700",
      cancelled: "bg-gray-100 text-gray-600",
    };

    return styles[status] || "bg-gray-100 text-gray-600";
  };

  if (loading) {
    return (
      <div className="py-24 text-center text-[#75665d]">
        Loading customer orders...
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[#e74725]">
            Vendor Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#29211d]">
            Customer Orders
          </h1>
          <p className="mt-2 text-[#75665d]">
            Manage incoming orders from your customers.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          className="flex items-center justify-center gap-2 rounded-xl border border-orange-200 px-4 py-3 text-sm font-semibold text-[#51443d] hover:bg-orange-50"
        >
          <RefreshCw size={16} />
          Refresh Orders
        </button>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {["all", "pending", "accepted", "rejected"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition ${
              filter === status
                ? "bg-[#e74725] text-white"
                : "border border-orange-200 bg-white text-[#51443d] hover:bg-orange-50"
            }`}
          >
            {status === "all" ? "All Orders" : status}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-orange-100 bg-white px-5 py-16 text-center">
          <Package className="mx-auto text-[#e74725]" size={42} />
          <h2 className="mt-4 text-xl font-bold text-[#29211d]">
            No orders found
          </h2>
          <p className="mt-2 text-sm text-[#75665d]">
            Customer orders will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5">
          {filteredOrders.map((order) => (
            <div
              key={order._id}
              className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-bold capitalize ${getStatusStyle(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>

                  <h2 className="mt-3 text-xl font-bold text-[#29211d]">
                    {order.itemInfo?.itemName || "Pizza Order"}
                  </h2>

                  <p className="mt-1 text-sm text-[#75665d]">
                    Customer: {order.customerInfo?.name || "Customer"}
                  </p>
                  <p className="text-sm text-[#75665d]">
                    {order.customerInfo?.email || ""}
                  </p>
                </div>

                <p className="text-xl font-bold text-[#e74725]">
                  ৳{order.itemInfo?.price || 0}
                </p>
              </div>

              <div className="mt-5 grid gap-3 border-t border-orange-100 pt-5 sm:grid-cols-2">
                <div className="flex items-start gap-2 text-sm text-[#51443d]">
                  <CalendarDays size={17} className="mt-0.5 text-[#e74725]" />
                  <span>
                    Delivery Date:{" "}
                    {order.deliveryDate
                      ? new Date(order.deliveryDate).toLocaleDateString()
                      : "Not specified"}
                  </span>
                </div>

                <div className="flex items-start gap-2 text-sm text-[#51443d]">
                  <MapPin size={17} className="mt-0.5 text-[#e74725]" />
                  <span>
                    {order.deliveryAddress || "No address"}
                  </span>
                </div>
              </div>

              {order.customerMessage && (
                <div className="mt-4 rounded-xl bg-[#fffaf2] p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#e74725]">
                    Customer Message
                  </p>
                  <p className="mt-2 text-sm text-[#51443d]">
                    {order.customerMessage}
                  </p>
                </div>
              )}

              {order.status === "pending" && (
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    disabled={updatingId === order._id}
                    onClick={() => handleStatus(order._id, "accepted")}
                    className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    <CheckCircle size={17} />
                    Accept Order
                  </button>

                  <button
                    disabled={updatingId === order._id}
                    onClick={() => handleStatus(order._id, "rejected")}
                    className="flex items-center gap-2 rounded-xl bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                  >
                    <XCircle size={17} />
                    Reject Order
                  </button>
                </div>
              )}

              {order.status !== "pending" && (
                <p className="mt-5 flex items-center gap-2 text-sm font-medium text-[#75665d]">
                  <Clock size={16} />
                  This order has already been processed.
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default VendorOrders;