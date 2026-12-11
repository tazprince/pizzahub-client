
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Flame,
  ShoppingBag,
  Star,
} from "lucide-react";

const featuredPizzas = [
  {
    id: "1",
    name: "Margherita Pizza",
    description: "Classic cheese, fresh basil and tomato sauce.",
    price: 450,
    category: "Classic",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: "2",
    name: "Pepperoni Pizza",
    description: "Loaded with pepperoni and melted mozzarella.",
    price: 550,
    category: "Meat Lovers",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: "3",
    name: "Veggie Supreme",
    description: "Fresh vegetables with delicious cheese.",
    price: 480,
    category: "Vegetarian",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: "4",
    name: "BBQ Chicken Pizza",
    description: "Smoky BBQ sauce with tender chicken pieces.",
    price: 620,
    category: "Specialty",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: "5",
    name: "Cheese Lovers",
    description: "A delicious combination of premium cheeses.",
    price: 520,
    category: "Classic",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: "6",
    name: "Chicken Supreme",
    description: "Chicken, olives, capsicum and special sauce.",
    price: 650,
    category: "Specialty",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=85",
  },
];

const FeaturedMenu = () => {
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
              Explore Our <span className="text-[#e74725]">Featured</span> Pizzas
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

        {/* Pizza Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPizzas.map((pizza, index) => (
            <motion.div
              key={pizza.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-orange-100 bg-[#fffaf2] transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <span className="absolute top-4 left-4 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#e74725] shadow">
                  {pizza.category}
                </span>

                <div className="absolute right-4 bottom-4 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-[#29211d] shadow">
                  <Star
                    size={15}
                    className="fill-[#f07832] text-[#f07832]"
                  />
                  {pizza.rating}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-extrabold text-[#29211d] transition group-hover:text-[#e74725]">
                  {pizza.name}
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
                      ৳{pizza.price}
                    </p>
                  </div>

                  <Link
                    href={`/menu/${pizza.id}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e74725] text-white shadow-md transition hover:bg-[#c93619]"
                    aria-label={`View ${pizza.name}`}
                  >
                    <ShoppingBag size={19} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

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
