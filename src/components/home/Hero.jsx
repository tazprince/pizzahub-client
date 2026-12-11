
import Link from "next/link";

const Hero = () => {
  return (
    <section className="overflow-hidden bg-[#fffaf2]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 lg:px-8 lg:py-24">

        {/* Left Content */}
        <div className="space-y-7">

          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-100 px-5 py-2 text-sm font-semibold text-[#e74725]">
            🍕 Fast Delivery • Hot & Fresh
          </span>

          <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-[#29211d] md:text-6xl lg:text-7xl">
            Delicious Pizza.
            <span className="block text-[#e74725]">
              Delivered to You!
            </span>
          </h1>

          <p className="max-w-lg text-lg leading-8 text-[#71645c]">
            Order your favorite pizza from PizzaHub and enjoy
            fresh, delicious flavors delivered straight to your
            doorstep.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">

            <Link
              href="/menu"
              className="rounded-full bg-[#e74725] px-8 py-4 font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-1 hover:bg-[#c93619]"
            >
              Explore Menu →
            </Link>

            <Link
              href="/menu"
              className="rounded-full border-2 border-[#29211d] px-8 py-4 font-bold text-[#29211d] transition hover:bg-[#29211d] hover:text-white"
            >
              Discover More
            </Link>

          </div>

          {/* Customer Rating */}
          <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
              {[
                "photo-1500648767791-00dcc994a43e",
                "photo-1534528741775-53994a69daeb",
                "photo-1506794778202-cad84cf45f1d",
              ].map((photo) => (
                <img
                  key={photo}
                  src={`https://images.unsplash.com/${photo}?w=80&h=80&fit=crop&crop=faces`}
                  alt="PizzaHub customer"
                  className="h-11 w-11 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>

            <div>
              <div className="text-lg tracking-wider text-orange-400">
                ★★★★★
              </div>
              <p className="text-sm font-semibold text-[#71645c]">
                Loved by pizza lovers
              </p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">

          <div className="absolute inset-5 rounded-full bg-orange-200 blur-3xl opacity-60" />

          <div className="relative overflow-hidden rounded-[40px]">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&auto=format&fit=crop&q=85"
              alt="Freshly baked delicious pizza"
              className="h-[350px] w-full rounded-[40px] object-cover shadow-2xl transition duration-700 hover:scale-105 md:h-[480px]"
            />
          </div>

          {/* Floating Badge */}
          <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white p-5 shadow-xl md:-left-8">
            <p className="text-sm font-medium text-gray-500">
              Freshly Baked
            </p>
            <p className="text-xl font-extrabold text-[#e74725]">
              100% Delicious 🍕
            </p>
          </div>

          <div className="absolute -right-3 -top-5 rounded-full bg-[#e74725] px-5 py-3 font-bold text-white shadow-lg md:-right-5">
            Hot & Fresh!
          </div>

        </div>
      </div>

      {/* Features */}
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 pb-12 md:grid-cols-4 lg:px-8">

        {[
          {
            icon: "🛵",
            title: "Fast Delivery",
            description: "Quick doorstep delivery",
          },
          {
            icon: "🛡️",
            title: "Secure Payment",
            description: "Safe transactions",
          },
          {
            icon: "🎧",
            title: "24/7 Support",
            description: "Always here to help",
          },
          {
            icon: "⭐",
            title: "Premium Quality",
            description: "Fresh ingredients",
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="flex items-center gap-3 rounded-2xl border border-orange-100 bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="text-3xl">{feature.icon}</span>

            <div>
              <h3 className="font-bold text-[#29211d]">
                {feature.title}
              </h3>
              <p className="text-xs text-gray-500">
                {feature.description}
              </p>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Hero;
