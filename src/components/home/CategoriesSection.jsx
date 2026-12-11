
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Pizza,
  Leaf,
  Drumstick,
  ChefHat,
  Coffee,
  Utensils,
} from "lucide-react";

const categories = [
  {
    name: "Classic Pizzas",
    description: "Timeless flavors everyone loves.",
    icon: Pizza,
    color: "bg-orange-100 text-[#e74725]",
    slug: "classic",
    count: "Classic flavors",
  },
  {
    name: "Vegetarian Pizzas",
    description: "Fresh veggies and delicious cheese.",
    icon: Leaf,
    color: "bg-green-100 text-green-700",
    slug: "vegetarian",
    count: "Fresh & healthy",
  },
  {
    name: "Meat Lovers",
    description: "Loaded with your favorite meats.",
    icon: Drumstick,
    color: "bg-red-100 text-red-700",
    slug: "meat-lovers",
    count: "Rich & savory",
  },
  {
    name: "Specialty / Gourmet",
    description: "Unique flavors for special cravings.",
    icon: ChefHat,
    color: "bg-purple-100 text-purple-700",
    slug: "specialty",
    count: "Chef's selection",
  },
  {
    name: "Sides & Appetizers",
    description: "Perfect bites to complete your meal.",
    icon: Utensils,
    color: "bg-yellow-100 text-yellow-700",
    slug: "sides",
    count: "Perfect sides",
  },
  {
    name: "Beverages & Desserts",
    description: "Sweet treats and refreshing drinks.",
    icon: Coffee,
    color: "bg-blue-100 text-blue-700",
    slug: "beverages",
    count: "Sweet & refreshing",
  },
];

const CategoriesSection = () => {
  return (
    <section className="bg-[#fffaf2] py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-[#e74725]">
            Explore Categories
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-[#29211d] sm:text-4xl">
            Find Your Perfect
            <span className="text-[#e74725]"> Flavor</span>
          </h2>

          <p className="mt-4 leading-7 text-[#76675e]">
            From classic favorites to exciting gourmet creations,
            discover something delicious for every craving.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
              >
                <Link
                  href={`/menu?category=${category.slug}`}
                  className="group flex h-full items-center gap-5 rounded-2xl border border-orange-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#e74725]/30 hover:shadow-lg"
                >
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${category.color} transition duration-300 group-hover:scale-110`}
                  >
                    <Icon size={30} strokeWidth={1.8} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="mb-1 text-xs font-semibold text-[#e74725]">
                      {category.count}
                    </p>

                    <h3 className="text-lg font-extrabold text-[#29211d] transition group-hover:text-[#e74725]">
                      {category.name}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-[#76675e]">
                      {category.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={21}
                    className="shrink-0 text-[#b6a69b] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#e74725]"
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default CategoriesSection;
