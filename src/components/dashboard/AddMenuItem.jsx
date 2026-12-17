"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import {
  ArrowLeft,
  LoaderCircle,
  Pizza,
  Upload,
  Image as ImageIcon,
  X,
} from "lucide-react";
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
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [previewImage, setPreviewImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    setSelectedImage(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setSelectedImage(null);
    setPreviewImage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedImage) {
      return toast.error("Please select a menu item image");
    }

    try {
      setLoading(true);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;
      console.log(
        "ImgBB API Key Available:",
        Boolean(process.env.NEXT_PUBLIC_IMGBB_API_KEY),
      );
      console.log("Starting direct ImgBB upload...");

      if (!token) {
        throw new Error("Please sign in again");
      }

      // Step 1: Upload image to backend
      const imageFormData = new FormData();
      imageFormData.append("image", selectedImage);

      const uploadRes = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
        {
          method: "POST",
          body: imageFormData,
        },
      );

      const uploadData = await uploadRes.json();
      console.log("ImgBB Upload Response:", uploadData);

      if (!uploadRes.ok || !uploadData.success) {
        throw new Error(uploadData.error?.message || "Image upload failed");
      }

      const imageUrl = uploadData.data.display_url;

      // Step 2: Submit menu item with uploaded image URL
      const res = await fetch(`${API_URL}/api/menu`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          images: [imageUrl],
        }),
      });

      const data = await res.json();
      console.log("Menu API Response:", data);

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
                Menu Item Image
              </label>

              {previewImage ? (
                <div className="relative w-full overflow-hidden rounded-xl border border-orange-200">
                  <img
                    src={previewImage}
                    alt="Selected menu item"
                    className="h-56 w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-500 shadow hover:bg-red-50"
                  >
                    <X size={18} />
                  </button>
                </div>
              ) : (
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-orange-200 bg-orange-50/50 px-5 py-10 text-center transition hover:border-[#e74725]">
                  <Upload size={30} className="mb-3 text-[#e74725]" />
                  <span className="font-semibold text-[#29211d]">
                    Click to upload an image
                  </span>
                  <span className="mt-1 text-xs text-[#76685f]">
                    JPG, PNG or WEBP (Maximum 5MB)
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}

              {selectedImage && (
                <p className="mt-2 flex items-center gap-2 text-xs text-green-700">
                  <ImageIcon size={15} />
                  {selectedImage.name}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#e74725] px-5 py-3.5 font-semibold text-white hover:bg-[#cf3519] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin" size={19} />
                  Uploading & Submitting...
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
