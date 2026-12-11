
"use client";

import { motion } from "framer-motion";
import {
  Search,
  ShoppingCart,
  Bike,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Choose Your Pizza",
    description:
      "Explore our delicious menu, discover your favorite pizza and choose what you love.",
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "Place Your Order",
    description:
      "Select your pizza, provide your delivery details and submit your order easily.",
  },
  {
    number: "03",
    icon: Bike,
    title: "Enjoy Your Delivery",
    description:
      "Track your order status and get ready to enjoy fresh, delicious pizza at home.",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="overflow-hidden bg-[#fffaf2] py-20"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-[#e74725]">
            <CheckCircle size={16} />
            Simple & Convenient
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-[#29211d] sm:text-4xl">
            Delicious Pizza in
            <span className="text-[#e74725]"> 3 Easy Steps</span>
          </h2>

          <p className="mt-4 leading-7 text-[#76675e]">
            Ordering your favorite pizza has never been easier.
            Follow these simple steps and enjoy!
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid gap-10 md:grid-cols-3">

          {/* Connecting Line */}
          <div className="absolute top-10 right-[17%] left-[17%] hidden border-t-2 border-dashed border-orange-200 md:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                {/* Icon */}
                <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border-4 border-white bg-[#e74725] text-white shadow-xl shadow-red-200 transition duration-300 hover:-translate-y-2">
                  <Icon size={32} strokeWidth={1.8} />

                  <span className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#29211d] text-xs font-extrabold text-white">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div className="mt-7 max-w-xs">
                  <h3 className="text-xl font-extrabold text-[#29211d]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#76675e]">
                    {step.description}
                  </p>
                </div>

                {index !== 2 && (
                  <ArrowRight
                    size={22}
                    className="mt-6 text-[#e74725] md:hidden"
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-3xl bg-[#29211d] px-6 py-10 text-center sm:px-12">
          <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
            Ready for Your Next Pizza?
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-orange-100/70">
            Your favorite flavors are just a few clicks away.
            Explore our menu and find your perfect pizza today.
          </p>

          <Link
            href="/menu"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#e74725] px-7 py-3.5 font-bold text-white transition hover:bg-[#c93619]"
          >
            Order Your Pizza
            <ArrowRight size={19} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
