"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Flame,
  ShoppingBag,
  Star,
  Loader2,
  Crown,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const FeaturedMenu = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedMenu = async () => {
      try {
        const res = await fetch(`${API_URL}/api/menu`);

        if (!res.ok) {
          throw new Error("Failed to load featured menu");
        }

        const result = await res.json();

        const menuItems = Array.isArray(result)
          ? result
          : result.items || result.data || result.menuItems || [];

        setPizzas(menuItems.slice(0, 6));
      } catch (error) {
        console.error("Featured menu error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedMenu();
  }, []);

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-[#e74725]">
              <Flame size={17} />
              Customer Favorites
            </div>

            <h2 className="text-3xl font-extrabold text-[#29211d] sm:text-4xl">
              Explore Our{" "}
              <span className="text-[#e74725]">Featured</span> Pizzas
            </h2>

            <p className="mt-3 max-w-xl leading-7 text-[#76675e]">
              Discover delicious flavors made with fresh ingredients
              and a passion for great pizza.
            </p>
          </div>

          <Link
            href="/menu"
            className="inline-flex w-fit items-center gap-2 font-bold text-[#e74725] transition hover:gap-3"
          >
            View All Menu
            <ArrowRight size={19} />
          </Link>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-60 items-center justify-center">
            <Loader2 className="animate-spin text-[#e74725]" size={35} />
          </div>
        ) : pizzas.length === 0 ? (
          <div className="rounded-3xl bg-[#fffaf2] px-5 py-16 text-center">
            <Flame className="mx-auto mb-3 text-[#e74725]" size={35} />
            <h3 className="text-xl font-bold text-[#29211d]">
              No Featured Pizzas Yet
            </h3>
            <p className="mt-2 text-sm text-[#76675e]">
              Approved and available menu items will appear here.
            </p>
          </div>
        ) : (
          /* Pizza Cards */
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {pizzas.map((pizza, index) => {
              const isPremium =
                pizza.vendor?.subscriptionPlan === "premium";

              const image = Array.isArray(pizza.images)
                ? pizza.images[0]
                : pizza.image || "";

              return (
                <motion.div
                  key={pizza._id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group overflow-hidden rounded-3xl border border-orange-100 bg-[#fffaf2] transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  {/* Image */}
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={
                        image ||
                        "https://placehold.co/700x500?text=PizzaHub"
                      }
                      alt={pizza.itemName}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />

                    <span className="absolute top-4 left-4 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#e74725] shadow">
                      {pizza.category}
                    </span>

                    {isPremium && (
                      <span className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-[#29211d] px-3 py-1.5 text-xs font-bold text-yellow-400 shadow">
                        <Crown size={14} />
                        Premium
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-extrabold text-[#29211d] transition group-hover:text-[#e74725]">
                      {pizza.itemName}
                    </h3>

                    <p className="mt-2 min-h-12 text-sm leading-6 text-[#76675e]">
                      {pizza.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-orange-100 pt-5">
                      <div>
                        <p className="text-xs font-medium text-[#76675e]">
                          Starting from
                        </p>

                        <p className="mt-1 text-2xl font-extrabold text-[#e74725]">
                          ৳{Number(pizza.price).toLocaleString("en-BD")}
                        </p>
                      </div>

                      <Link
                        href={`/menu/${pizza._id}`}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e74725] text-white shadow-md transition hover:bg-[#c93619]"
                        aria-label={`View ${pizza.itemName}`}
                      >
                        <ShoppingBag size={19} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#e74725] px-7 py-3 font-bold text-[#e74725] transition hover:bg-[#e74725] hover:text-white"
          >
            Explore Full Menu
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedMenu;
