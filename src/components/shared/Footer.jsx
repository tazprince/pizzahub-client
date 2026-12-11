
import Link from "next/link";
import {
  Pizza,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
} from "lucide-react";

const socialIcons = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="currentColor"
      >
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.6v8h3.4Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="currentColor"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 17.5V9.7H5.75v7.8h2.59ZM7.05 8.64a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM18.25 17.5v-4.28c0-2.29-1.22-3.35-2.85-3.35a2.46 2.46 0 0 0-2.22 1.22V9.7h-2.59v7.8h2.59v-4.27c0-1.12.21-2.2 1.6-2.2 1.37 0 1.39 1.28 1.39 2.27v4.2h2.08Z" />
      </svg>
    ),
  },
];

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Browse Menu", href: "/menu" },
    { name: "Sign In", href: "/sign-in" },
    { name: "Sign Up", href: "/sign-up" },
  ];

  const categories = [
    "Classic Pizzas",
    "Vegetarian Pizzas",
    "Meat Lovers",
    "Specialty Pizzas",
    "Sides & Appetizers",
    "Beverages & Desserts",
  ];

  return (
    <footer className="bg-[#29211d] text-white">

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

        {/* Brand */}
        <div>
          <Link href="/" className="flex items-center gap-2">
            <div className="rounded-xl bg-[#e74725] p-2">
              <Pizza size={25} />
            </div>

            <span className="text-2xl font-extrabold text-[#e74725]">
              Pizza<span className="text-white">Hub</span>
            </span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
            Every slice tells a story. Discover delicious pizzas
            from local restaurants and enjoy fresh flavors
            delivered to your door.
          </p>

          {/* Social Icons */}
          <div className="mt-6 flex gap-3">
            {socialIcons.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="rounded-full border border-white/10 p-2.5 text-gray-400 transition hover:border-[#e74725] hover:bg-[#e74725] hover:text-white"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-6 text-lg font-bold">Quick Links</h3>

          <div className="flex flex-col gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center gap-2 text-sm text-gray-400 transition hover:translate-x-1 hover:text-[#f07832]"
              >
                <ArrowUpRight size={15} />
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="mb-6 text-lg font-bold">Our Categories</h3>

          <div className="flex flex-col gap-4">
            {categories.map((category) => (
              <Link
                key={category}
                href="/menu"
                className="text-sm text-gray-400 transition hover:text-[#f07832]"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-6 text-lg font-bold">Get In Touch</h3>

          <div className="flex flex-col gap-5 text-sm text-gray-400">

            <p className="flex items-start gap-3">
              <MapPin size={19} className="shrink-0 text-[#f07832]" />
              Dhaka, Bangladesh
            </p>

            <p className="flex items-center gap-3">
              <Phone size={19} className="shrink-0 text-[#f07832]" />
              +880 1234-567890
            </p>

            <p className="flex items-center gap-3">
              <Mail size={19} className="shrink-0 text-[#f07832]" />
              support@pizzahub.com
            </p>

          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center text-sm text-gray-500 sm:flex-row lg:px-8">

          <p>
            © 2026 PizzaHub. All rights reserved.
          </p>

          <p>
            Made with passion for pizza lovers.
          </p>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
