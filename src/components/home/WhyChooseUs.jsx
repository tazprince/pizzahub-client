
"use client";

import { motion } from "framer-motion";
import {
  Clock,
  ShieldCheck,
  ChefHat,
  Heart,
  Truck,
  Headphones,
} from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Fast Delivery",
    description:
      "Get your favorite pizza delivered fresh and hot right to your doorstep.",
    color: "bg-orange-100 text-[#e74725]",
  },
  {
    icon: ChefHat,
    title: "Quality Ingredients",
    description:
      "We believe great pizza starts with fresh ingredients and delicious recipes.",
    color: "bg-green-100 text-green-700",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Restaurants",
    description:
      "Discover delicious food from restaurants you can trust.",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: Heart,
    title: "Made With Love",
    description:
      "Every pizza is prepared with care to make your meal special.",
    color: "bg-red-100 text-red-700",
  },
  {
    icon: Truck,
    title: "Easy Ordering",
    description:
      "Browse menus and place your order through a simple experience.",
    color: "bg-purple-100 text-purple-700",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "We are here to help whenever you need assistance with your order.",
    color: "bg-yellow-100 text-yellow-700",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-[#e74725]">
            Why PizzaHub?
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-[#29211d] sm:text-4xl">
            More Than Just
            <span className="text-[#e74725]"> Pizza Delivery</span>
          </h2>

          <p className="mt-4 leading-7 text-[#76675e]">
            We make ordering your favorite food easier, faster
            and more enjoyable. Here is what makes PizzaHub special.
          </p>
        </div>

        {/* Features */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="group rounded-3xl border border-orange-100 bg-[#fffaf2] p-7 transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl"
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color} transition duration-300 group-hover:scale-110`}
                >
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <h3 className="text-xl font-extrabold text-[#29211d] transition group-hover:text-[#e74725]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#76675e]">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
