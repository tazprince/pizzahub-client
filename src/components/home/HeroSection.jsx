"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Star,
  Utensils,
} from "lucide-react";

const HeroSection = () => {
  return (
    <section className="overflow-hidden bg-[#fffaf2]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24 lg:px-8">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-[#e74725]">
            <Star size={16} fill="currentColor" />
            Freshly Baked, Just for You
          </div>

          <h1 className="max-w-xl text-4xl leading-tight font-extrabold tracking-tight text-[#29211d] sm:text-5xl lg:text-6xl">
            Your Favorite Pizza,
            <span className="mt-2 block text-[#e74725]">
              Delivered Fresh.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#51443d] md:text-lg">
            Craving something delicious? Explore amazing pizzas
            from your favorite restaurants and get them delivered
            fresh to your doorstep.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#e74725] px-7 py-3.5 font-bold text-white shadow-lg shadow-red-200 transition hover:-translate-y-1 hover:bg-[#c93619]"
            >
              Explore Menu
              <ArrowRight size={19} />
            </Link>

            <Link
              href="#how-it-works"
              className="rounded-full border border-orange-200 px-7 py-3.5 font-bold text-[#29211d] transition hover:bg-orange-100"
            >
              How It Works
            </Link>
          </div>

          {/* Highlights */}
          <div className="mt-12 flex flex-wrap gap-8">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-orange-100 p-3 text-[#e74725]">
                <Clock size={21} />
              </div>
              <div>
                <p className="font-bold text-[#29211d]">Fast Delivery</p>
                <p className="text-sm text-[#76675e]">Fresh at your door</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-full bg-orange-100 p-3 text-[#e74725]">
                <Utensils size={21} />
              </div>
              <div>
                <p className="font-bold text-[#29211d]">Quality Food</p>
                <p className="text-sm text-[#76675e]">Made with love</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -right-5 -bottom-5 h-64 w-64 rounded-full bg-orange-200/60 blur-3xl" />

          <div
            className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-cover bg-center shadow-2xl"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=85')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/30 bg-white/90 p-4 shadow-lg backdrop-blur-md">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-[#76675e]">
                    Made for pizza lovers
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold text-[#29211d]">
                    Every Slice, A Delight!
                  </h3>
                </div>

                <div className="rounded-xl bg-[#e74725] p-3 text-white">
                  <Star size={24} fill="currentColor" />
                </div>
              </div>
            </div>
          </div>

          {/* Floating Badge */}
          <div className="absolute -top-5 -left-5 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-xl">
            <Star size={20} className="text-[#f07832]" fill="currentColor" />
            <div>
              <p className="text-sm font-extrabold text-[#29211d]">
                Delicious
              </p>
              <p className="text-xs text-[#76675e]">Every single bite</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
