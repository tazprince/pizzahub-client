"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import {
  Plus,
  Trash2,
  LoaderCircle,
  RefreshCw,
  Pizza,
  MapPin,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const VendorMenu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const getToken = async () => {
    const result = await authClient.token();
    const token = result.data?.token;

    if (!token) throw new Error("Please sign in again.");
    return token;
  };

  const loadItems = async () => {
    try {
      setLoading(true);
      setError("");

      const token = await getToken();

      const res = await fetch(`${API_URL}/api/vendor/menu`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setItems(data.items || []);
    } catch (err) {
      setError(err.message || "Failed to load menu items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const updateAvailability = async (item) => {
    try {
      setUpdatingId(item._id);

      const token = await getToken();

      const res = await fetch(`${API_URL}/api/menu/${item._id}/availability`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          isAvailable: !item.isAvailable,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      await loadItems();
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingId("");
    }
  };

  const deleteItem = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this menu item?",
    );

    if (!confirmed) return;

    try {
      setUpdatingId(id);

      const token = await getToken();

      const res = await fetch(`${API_URL}/api/menu/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setItems((previous) => previous.filter((item) => item._id !== id));
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingId("");
    }
  };

  const statusStyle = {
    approved: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    rejected: "bg-red-100 text-red-700",
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle className="animate-spin text-[#e74725]" size={36} />
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#fffaf2] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#e74725]">
              VENDOR DASHBOARD
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[#29211d]">
              My Menu Items
            </h1>
            <p className="mt-2 text-sm text-[#76685f]">
              Manage your restaurant&apos;s menu items and availability.
            </p>
          </div>

          <Link
            href="/dashboard/vendor/add-menu"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#e74725] px-5 py-3 font-semibold text-white hover:bg-[#cf3519]"
          >
            <Plus size={19} /> Add Menu Item
          </Link>
        </div>

        {error && (
          <div className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">
            {error}
            <button
              onClick={loadItems}
              className="ml-3 inline-flex items-center gap-1 font-semibold"
            >
              <RefreshCw size={15} /> Retry
            </button>
          </div>
        )}

        {!error && items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-orange-100 bg-white px-5 py-16 text-center">
            <Pizza className="mx-auto text-[#e74725]" size={42} />
            <h2 className="mt-4 text-xl font-bold text-[#29211d]">
              No Menu Items Yet
            </h2>
            <p className="mt-2 text-sm text-[#76685f]">
              Add your first pizza item to get started.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <div
                key={item._id}
                className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm"
              >
                <div className="relative h-52 bg-orange-50">
                  {item.images?.[0] ? (
                    <Image
                      src={item.images[0]}
                      alt={item.itemName}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Pizza size={45} className="text-[#e74725]" />
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#e74725]">
                        {item.category}
                      </p>
                      <h2 className="mt-1 text-lg font-bold text-[#29211d]">
                        {item.itemName}
                      </h2>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        statusStyle[item.status] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-sm text-[#76685f]">
                    {item.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-xl font-bold text-[#29211d]">
                      ৳{item.price}
                    </p>
                    <p className="flex items-center gap-1 text-sm text-[#76685f]">
                      <MapPin size={15} /> {item.location}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-orange-100 pt-4">
                    <div>
                      <p className="text-sm font-semibold text-[#29211d]">
                        Availability
                      </p>
                      <p className="text-xs text-[#76685f]">
                        {item.isAvailable ? "Available" : "Unavailable"}
                      </p>
                    </div>

                    <button
                      disabled={
                        item.status !== "approved" || updatingId === item._id
                      }
                      onClick={() => updateAvailability(item)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold ${
                        item.status !== "approved"
                          ? "cursor-not-allowed bg-gray-100 text-gray-400"
                          : item.isAvailable
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {updatingId === item._id
                        ? "Updating..."
                        : item.isAvailable
                          ? "Deactivate"
                          : "Activate"}
                    </button>
                  </div>

                  <Link
                    href={`/dashboard/vendor/menu/${item._id}/edit`}
                    className="rounded-lg border border-orange-200 px-4 py-2 text-sm font-semibold text-[#51443d] transition hover:bg-orange-50"
                  >
                    Edit
                  </Link>

                  <button
                    disabled={updatingId === item._id}
                    onClick={() => deleteItem(item._id)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={16} /> Delete Item
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default VendorMenu;
