import Link from "next/link";
import AuthStatus from "@/components/shared/AuthStatus";
import {
  Pizza,
  Menu,
  ArrowRight,
  Home,
  UtensilsCrossed,
  LogIn,
} from "lucide-react";

const Navbar = () => {
  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "Browse Menu", href: "/menu", icon: UtensilsCrossed },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-[#fffaf2]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-[#e74725] p-2 text-white shadow-md">
            <Pizza size={25} />
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-[#e74725]">
            Pizza<span className="text-[#29211d]">Hub</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center gap-2 font-semibold text-[#51443d] transition hover:text-[#e74725]"
              >
                <Icon size={17} />
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Authentication Buttons */}
        <div className="hidden md:flex items-center">
          <AuthStatus />
        </div>

        {/* Mobile Navigation */}
        <details className="group relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-center rounded-xl border border-orange-200 p-2.5 text-[#29211d] transition hover:bg-orange-100">
            <Menu size={23} />
          </summary>

          <div className="absolute right-0 top-14 w-64 rounded-2xl border border-orange-100 bg-[#fffaf2] p-5 shadow-xl">
            <div className="flex flex-col gap-5">

              {navLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="flex items-center gap-3 font-semibold text-[#51443d] hover:text-[#e74725]"
                  >
                    <Icon size={18} />
                    {link.name}
                  </Link>
                );
              })}

              <hr className="border-orange-100" />

              {/* Mobile Authentication */}
              <AuthStatus />

            </div>
          </div>
        </details>

      </nav>
    </header>
  );
};

export default Navbar;
