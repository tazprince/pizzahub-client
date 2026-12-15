"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { ArrowLeft, Save } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categories = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty/Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

const EditMenuItem = ({ itemId }) => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    description: "",
    price: "",
    location: "",
    image: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadItem = async () => {
      try {
        const tokenResult = await authClient.token();
        const token = tokenResult.data?.token;

        const res = await fetch(`${API_URL}/api/vendor/menu`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await res.json();

        console.log("API RESPONSE:", result);
        console.log("ROUTE ITEM ID:", itemId);

        if (!res.ok) {
          throw new Error(result.message || "Failed to load menu items");
        }

        const menuItems = Array.isArray(result)
  ? result
  : result.items || result.data || result.menuItems || [];

        console.log("MENU ITEMS:", menuItems);

        const item = menuItems.find(
          (menuItem) => String(menuItem._id) === String(itemId),
        );

        console.log("FOUND ITEM:", item);

        if (!item) {
          throw new Error("Menu item not found");
        }

        setFormData({
          itemName: item.itemName || "",
          category: item.category || "",
          description: item.description || "",
          price: item.price || "",
          location: item.location || "",
          image: item.images?.[0] || "",
        });
      } catch (error) {
        console.error("LOAD ITEM ERROR:", error);
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadItem();
  }, [itemId]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const res = await fetch(`${API_URL}/api/menu/${itemId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          itemName: formData.itemName,
          category: formData.category,
          description: formData.description,
          price: Number(formData.price),
          location: formData.location,
          images: [formData.image],
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update menu item");
      }

      toast.success("Menu item updated! Waiting for admin approval.");
      router.push("/dashboard/vendor/menu");
      router.refresh();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-[#51443d]">
        Loading menu item...
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <Link
        href="/dashboard/vendor/menu"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#51443d] hover:text-[#e74725]"
      >
        <ArrowLeft size={17} />
        Back to My Menu
      </Link>

      <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-[#29211d]">Edit Menu Item</h1>

        <p className="mt-2 text-sm text-[#75665d]">
          Updated items will be submitted for admin approval again.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#29211d]">
              Item Name
            </label>
            <input
              required
              name="itemName"
              value={formData.itemName}
              onChange={handleChange}
              className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#29211d]">
              Category
            </label>
            <select
              required
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
            >
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#29211d]">
              Description
            </label>
            <textarea
              required
              rows={4}
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#29211d]">
                Price (BDT)
              </label>
              <input
                required
                min="1"
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#29211d]">
                Location
              </label>
              <input
                required
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#29211d]">
              Image URL
            </label>
            <input
              required
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
            />
          </div>

          <button
            disabled={saving}
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#e74725] px-5 py-3 font-semibold text-white transition hover:bg-[#c93619] disabled:opacity-60"
          >
            <Save size={18} />
            {saving ? "Updating..." : "Update Menu Item"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default EditMenuItem;
