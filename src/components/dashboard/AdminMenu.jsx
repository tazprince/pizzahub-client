"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { Check, X, RefreshCw } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const AdminMenu = () => {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchItems = async () => {
    try {
      setLoading(true);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const res = await fetch(
        `${API_URL}/api/admin/menu?status=${status}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to load menu items");
      }

      setItems(
        Array.isArray(result)
          ? result
          : result.items || result.data || []
      );
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [status]);

  const handleApproval = async (itemId, newStatus) => {
    try {
      setUpdatingId(itemId);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const res = await fetch(
        `${API_URL}/api/admin/menu/${itemId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to update status");
      }

      toast.success(`Menu item ${newStatus} successfully`);
      await fetchItems();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#e74725]">
            Admin Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#29211d]">
            Menu Management
          </h1>
          <p className="mt-2 text-[#75665d]">
            Review and manage vendor menu submissions.
          </p>
        </div>

        <button
          onClick={fetchItems}
          className="flex items-center justify-center gap-2 rounded-xl border border-orange-200 px-4 py-3 text-sm font-semibold text-[#51443d] hover:bg-orange-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {["pending", "approved", "rejected"].map((value) => (
          <button
            key={value}
            onClick={() => setStatus(value)}
            className={`rounded-full px-5 py-2 text-sm font-semibold capitalize ${
              status === value
                ? "bg-[#e74725] text-white"
                : "border border-orange-200 bg-white text-[#51443d]"
            }`}
          >
            {value}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="py-20 text-center text-[#75665d]">
          Loading menu items...
        </p>
      ) : items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-orange-100 bg-white p-12 text-center">
          <h2 className="text-xl font-bold text-[#29211d]">
            No {status} items found
          </h2>
          <p className="mt-2 text-sm text-[#75665d]">
            Menu submissions will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm"
            >
              {item.images?.[0] && (
                <img
                  src={item.images[0]}
                  alt={item.itemName}
                  className="h-52 w-full object-cover"
                />
              )}

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#e74725]">
                      {item.category}
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-[#29211d]">
                      {item.itemName}
                    </h2>
                  </div>

                  <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold capitalize text-[#e74725]">
                    {item.status}
                  </span>
                </div>

                <p className="mt-3 text-sm text-[#75665d]">
                  {item.description}
                </p>

                <div className="mt-4 flex justify-between text-sm text-[#51443d]">
                  <span>৳{item.price}</span>
                  <span>{item.location}</span>
                </div>

                {status === "pending" && (
                  <div className="mt-5 flex gap-3">
                    <button
                      disabled={updatingId === item._id}
                      onClick={() => handleApproval(item._id, "approved")}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                    >
                      <Check size={17} />
                      Approve
                    </button>

                    <button
                      disabled={updatingId === item._id}
                      onClick={() => handleApproval(item._id, "rejected")}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                    >
                      <X size={17} />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default AdminMenu;