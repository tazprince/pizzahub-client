
import Link from "next/link";

const Navbar = () => {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Browse Menu", href: "/menu" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-[#fffaf2]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-3xl">🍕</span>

          <span className="text-2xl font-extrabold tracking-tight text-[#e74725]">
            Pizza<span className="text-[#29211d]">Hub</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-semibold text-[#51443d] transition hover:text-[#e74725]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Authentication Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/sign-in"
            className="rounded-full px-5 py-2.5 font-semibold text-[#29211d] transition hover:bg-orange-100"
          >
            Sign In
          </Link>

          <Link
            href="/sign-up"
            className="rounded-full bg-[#e74725] px-6 py-2.5 font-semibold text-white shadow-md transition hover:bg-[#c93619]"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Navigation */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-lg p-2 text-2xl text-[#29211d]">
            ☰
          </summary>

          <div className="absolute right-0 top-14 w-64 rounded-xl border border-orange-100 bg-white p-5 shadow-xl">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="font-semibold text-[#51443d] hover:text-[#e74725]"
                >
                  {link.name}
                </Link>
              ))}

              <hr className="border-orange-100" />

              <Link
                href="/sign-in"
                className="font-semibold text-[#29211d]"
              >
                Sign In
              </Link>

              <Link
                href="/sign-up"
                className="rounded-full bg-[#e74725] px-5 py-2.5 text-center font-semibold text-white"
              >
                Get Started
              </Link>
            </div>
          </div>
        </details>

      </nav>
    </header>
  );
};

export default Navbar;
