"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { ArrowLeft, MapPin, CalendarDays, ShoppingBag } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const MenuDetails = ({ itemId }) => {
  const router = useRouter();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ordering, setOrdering] = useState(false);

  const [formData, setFormData] = useState({
    deliveryDate: "",
    deliveryAddress: "",
    customerMessage: "",
  });

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const minDate = [
    tomorrow.getFullYear(),
    String(tomorrow.getMonth() + 1).padStart(2, "0"),
    String(tomorrow.getDate()).padStart(2, "0"),
  ].join("-");

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const tokenResult = await authClient.token();
        const token = tokenResult.data?.token;

        const res = await fetch(`${API_URL}/api/menu/${itemId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await res.json();

        if (!res.ok) {
          throw new Error(result.message || "Failed to load menu item");
        }

        const menuItem = result.item || result.data || result;
        setItem(menuItem);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [itemId]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOrder = async (e) => {
    e.preventDefault();

    try {
      setOrdering(true);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const res = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          menuItemId: itemId,
          deliveryDate: formData.deliveryDate,
          deliveryAddress: formData.deliveryAddress,
          customerMessage: formData.customerMessage,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to place order");
      }

      toast.success("Your order has been placed successfully!");

      router.push("/dashboard/customer/orders");
      router.refresh();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setOrdering(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center text-[#75665d]">
        Loading pizza details...
      </div>
    );
  }

  if (!item) {
    return (
      <div className="px-4 py-24 text-center">
        <h2 className="text-2xl font-bold text-[#29211d]">
          Menu item not found
        </h2>
        <Link
          href="/menu"
          className="mt-5 inline-block font-semibold text-[#e74725]"
        >
          Back to Menu
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href="/menu"
        className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#51443d] hover:text-[#e74725]"
      >
        <ArrowLeft size={17} />
        Back to Menu
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative min-h-[320px] overflow-hidden rounded-3xl bg-orange-50 sm:min-h-[480px]">
          {item.images?.[0] && (
            <Image
              src={item.images[0]}
              alt={item.itemName}
              fill
              unoptimized
              className="object-cover"
            />
          )}
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#e74725]">
            {item.category}
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#29211d] sm:text-4xl">
            {item.itemName}
          </h1>

          <p className="mt-4 leading-7 text-[#75665d]">
            {item.description}
          </p>

          <p className="mt-5 text-3xl font-bold text-[#e74725]">
            ৳{item.price}
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-[#51443d]">
            <MapPin size={18} className="text-[#e74725]" />
            {item.location}
          </div>

          <div className="mt-8 rounded-2xl border border-orange-100 bg-white p-5 sm:p-6">
            <h2 className="text-xl font-bold text-[#29211d]">
              Place Your Order
            </h2>

            <form onSubmit={handleOrder} className="mt-5 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#51443d]">
                  <CalendarDays className="mr-2 inline" size={16} />
                  Delivery Date
                </label>

                <input
                  required
                  type="date"
                  name="deliveryDate"
                  min={minDate}
                  value={formData.deliveryDate}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#51443d]">
                  Delivery Address
                </label>

                <textarea
                  required
                  rows={3}
                  name="deliveryAddress"
                  value={formData.deliveryAddress}
                  onChange={handleChange}
                  placeholder="Enter your full delivery address"
                  className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#51443d]">
                  Message (Optional)
                </label>

                <textarea
                  rows={2}
                  name="customerMessage"
                  value={formData.customerMessage}
                  onChange={handleChange}
                  placeholder="Any special instructions?"
                  className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#e74725]"
                />
              </div>

              <button
                disabled={ordering}
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#e74725] px-5 py-3.5 font-bold text-white transition hover:bg-[#c93619] disabled:opacity-60"
              >
                <ShoppingBag size={18} />
                {ordering ? "Placing Order..." : "Place Order"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuDetails;