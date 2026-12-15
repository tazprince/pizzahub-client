
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { ArrowLeft, LoaderCircle, Pizza } from "lucide-react";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categories = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty/Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

const AddMenuItem = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    description: "",
    price: "",
    location: "",
    images: [""],
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.images[0].trim()) {
      return toast.error("Please provide an image URL");
    }

    try {
      setLoading(true);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      if (!token) {
        throw new Error("Please sign in again");
      }

      const res = await fetch(`${API_URL}/api/menu`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          images: formData.images.filter((image) => image.trim()),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to add menu item");
      }

      toast.success("Menu item submitted for admin approval!");

      router.push("/dashboard/vendor/menu");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#fffaf2] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/dashboard/vendor/menu"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#76685f] hover:text-[#e74725]"
        >
          <ArrowLeft size={17} /> Back to My Menu
        </Link>

        <div className="mt-6 rounded-3xl border border-orange-100 bg-white p-6 shadow-sm md:p-9">
          <div className="mb-7">
            <div className="inline-flex rounded-xl bg-orange-100 p-3 text-[#e74725]">
              <Pizza size={25} />
            </div>

            <h1 className="mt-4 text-3xl font-bold text-[#29211d]">
              Add New Menu Item
            </h1>

            <p className="mt-2 text-sm text-[#76685f]">
              Add your delicious item to PizzaHub. It will be visible after
              admin approval.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#29211d]">
                Item Name
              </label>
              <input
                required
                minLength={3}
                name="itemName"
                value={formData.itemName}
                onChange={handleChange}
                placeholder="e.g. Chicken Supreme Pizza"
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
                className="w-full rounded-xl border border-orange-200 bg-white px-4 py-3 outline-none focus:border-[#e74725]"
              >
                <option value="">Select a category</option>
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
                minLength={10}
                rows={4}
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your menu item..."
                className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#29211d]">
                Price (BDT)
              </label>
              <input
                required
                type="number"
                min="1"
                step="0.01"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g. 450"
                className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#29211d]">
                Restaurant Location
              </label>
              <input
                required
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Dhanmondi, Dhaka"
                className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#29211d]">
                Image URL
              </label>
              <input
                required
                type="url"
                name="image"
                value={formData.images[0]}
                onChange={(e) =>
                  setFormData((previous) => ({
                    ...previous,
                    images: [e.target.value],
                  }))
                }
                placeholder="https://example.com/pizza.jpg"
                className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
              />
              <p className="mt-2 text-xs text-[#76685f]">
                For now, provide a valid image URL. We will integrate image
                upload later.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#e74725] px-5 py-3.5 font-semibold text-white hover:bg-[#cf3519] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin" size={19} />
                  Submitting...
                </>
              ) : (
                "Submit Menu Item"
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AddMenuItem;
