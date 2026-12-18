"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, MapPin, Search, SlidersHorizontal } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const categories = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

const MenuBrowser = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (search) params.append("search", search);
        if (category) params.append("category", category);
        if (location) params.append("location", location);
        if (sort) params.append("sort", sort);

        const res = await fetch(`${API_URL}/api/menu?${params.toString()}`);

        if (!res.ok) {
          throw new Error("Failed to load menu items");
        }

        const data = await res.json();

        const items = data.items || [];

        items.sort((a, b) => {
          const aPremium = a.vendor?.subscriptionPlan === "premium";
          const bPremium = b.vendor?.subscriptionPlan === "premium";

          return Number(bPremium) - Number(aPremium);
        });

        setMenuItems(items);
      } catch (error) {
        console.error(error);
        setError("Unable to load menu items. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenuItems();
  }, [search, category, location, sort]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      {/* Heading */}
      <div className="mb-8">
        <p className="mb-2 font-semibold uppercase tracking-wider text-[#e74725]">
          Explore Our Menu
        </p>

        <h1 className="text-3xl font-bold text-[#29211d] md:text-4xl">
          Discover Your Favorite Pizza
        </h1>

        <p className="mt-3 text-[#51443d]">
          Fresh, delicious and made with love.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center gap-2">
          <SlidersHorizontal size={20} className="text-[#e74725]" />

          <h2 className="font-bold text-[#29211d]">Find Your Perfect Pizza</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Search */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search pizza..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-orange-100 py-3 pl-10 pr-4 outline-none focus:border-[#e74725]"
            />
          </div>

          {/* Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-orange-100 px-4 py-3 outline-none focus:border-[#e74725]"
          >
            <option value="">All Categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Location */}
          <input
            type="text"
            placeholder="Search location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full rounded-xl border border-orange-100 px-4 py-3 outline-none focus:border-[#e74725]"
          />

          {/* Sorting */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full rounded-xl border border-orange-100 px-4 py-3 outline-none focus:border-[#e74725]"
          >
            <option value="">Default Sorting</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <button
          onClick={() => {
            setSearch("");
            setCategory("");
            setLocation("");
            setSort("");
          }}
          className="mt-4 text-sm font-semibold text-[#e74725] hover:underline"
        >
          Clear All Filters
        </button>
      </div>

      {/* Result Count */}
      <p className="mb-6 text-sm text-[#51443d]">
        Showing {menuItems.length} menu items
      </p>

      {/* Loading */}
      {loading && (
        <div className="flex min-h-[300px] items-center justify-center">
          <div className="flex items-center gap-3 text-[#e74725]">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p className="font-medium">Loading delicious pizzas...</p>
          </div>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="flex min-h-[300px] items-center justify-center">
          <p className="text-center text-red-500">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && menuItems.length === 0 && (
        <div className="flex min-h-[300px] flex-col items-center justify-center">
          <h3 className="text-xl font-bold text-[#29211d]">
            No Menu Items Found
          </h3>

          <p className="mt-2 text-[#51443d]">
            Try changing your search or filters.
          </p>
        </div>
      )}

      {/* Menu Cards */}
      {!loading && !error && menuItems.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-56 bg-[#fff4e8]">
                <img
                  src={item.images?.[0] || "/placeholder-pizza.png"}
                  alt={item.itemName}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-5">
                <p className="text-sm font-medium text-[#e74725]">
                  {item.category}
                </p>

                <h2 className="mt-2 text-xl font-bold text-[#29211d]">
                  {item.itemName}
                </h2>

                <p className="mt-2 line-clamp-2 text-sm text-[#51443d]">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-xl font-bold text-[#e74725]">
                    ৳{item.price}
                  </span>

                  <span className="flex items-center gap-1 text-sm text-[#51443d]">
                    <MapPin size={15} />
                    {item.location}
                  </span>
                </div>

                {/* Vendor Information */}
                <div className="mt-4 flex items-center justify-between border-t border-orange-100 pt-4">
                  <div className="flex items-center gap-2">
                    <div className="h-9 w-9 overflow-hidden rounded-full bg-orange-100">
                      {item.vendor?.image ? (
                        <img
                          src={item.vendor.image}
                          alt={item.vendor.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center font-bold text-[#e74725]">
                          {item.vendor?.name?.charAt(0) || "P"}
                        </div>
                      )}
                    </div>

                    <div>
                      <p className="text-xs text-[#51443d]">Restaurant</p>

                      <p className="max-w-37.5 truncate text-sm font-semibold text-[#29211d]">
                        {item.vendor?.businessName ||
                          item.vendor?.name ||
                          "Local Restaurant"}
                      </p>
                    </div>
                  </div>

                  {item.vendor?.subscriptionPlan === "premium" && (
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#e74725]">
                      Premium
                    </span>
                  )}
                </div>

                <Link
                  href={`/menu/${item._id}`}
                  className="mt-5 block rounded-xl bg-[#e74725] px-4 py-3 text-center font-semibold text-white transition hover:bg-[#c93619]"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default MenuBrowser;
