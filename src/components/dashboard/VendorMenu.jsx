"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import {
  Plus,
  Trash2,
  LoaderCircle,
  RefreshCw,
  Pizza,
  MapPin,
  X,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const VendorMenu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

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

      toast.success(
        item.isAvailable
          ? "Menu item deactivated successfully!"
          : "Menu item activated successfully!",
      );

      await loadItems();
    } catch (err) {
      toast.error(err.message || "Failed to update availability");
    } finally {
      setUpdatingId("");
    }
  };

  const deleteItem = async (id) => {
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

      toast.success("Menu item deleted successfully!");
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message || "Failed to delete menu item");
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
          !error && (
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
                          statusStyle[item.status] ||
                          "bg-gray-100 text-gray-700"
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

                    <div className="mt-5 flex gap-3 border-t border-orange-100 pt-4">
                      <Link
                        href={`/dashboard/vendor/menu/${item._id}/edit`}
                        className="flex-1 rounded-lg border border-orange-200 px-4 py-2.5 text-center text-sm font-semibold text-[#51443d] transition hover:bg-orange-50"
                      >
                        Edit
                      </Link>

                      <button
                        disabled={updatingId === item._id}
                        onClick={() => setDeleteTarget(item)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
          onClick={() => {
            if (!updatingId) setDeleteTarget(null);
          }}
        >
          <div
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setDeleteTarget(null)}
              disabled={updatingId === deleteTarget._id}
              className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
            >
              <X size={19} />
            </button>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
              <Trash2 size={28} />
            </div>

            <h2 className="mt-5 text-center text-xl font-bold text-[#29211d]">
              Delete Menu Item?
            </h2>

            <p className="mt-3 text-center text-sm leading-6 text-[#76685f]">
              Are you sure you want to delete{" "}
              <span className="font-bold text-[#29211d]">
                {deleteTarget.itemName}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-7 flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={updatingId === deleteTarget._id}
                className="flex-1 rounded-xl border border-orange-200 py-3 font-semibold text-[#51443d] transition hover:bg-orange-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={() => deleteItem(deleteTarget._id)}
                disabled={updatingId === deleteTarget._id}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
              >
                {updatingId === deleteTarget._id ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={17} />
                    Delete Item
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default VendorMenu;
