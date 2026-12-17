
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Store,
  Pizza,
  ShoppingBag,
  ClipboardList,
  Settings,
  Crown,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const navigation = {
  admin: [
    { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { name: "Manage Users", href: "/dashboard/admin/users", icon: Users },
    { name: "Manage Menu Items", href: "/dashboard/admin/menu", icon: Pizza },
  ],
  vendor: [
    { name: "Overview", href: "/dashboard/vendor", icon: LayoutDashboard },
    { name: "My Menu Items", href: "/dashboard/vendor/menu", icon: Pizza },
    { name: "Add Menu Item", href: "/dashboard/vendor/add-menu", icon: Store },
    { name: "Customer Orders", href: "/dashboard/vendor/orders", icon: ClipboardList },
    { name: "Subscription", href: "/dashboard/vendor/subscription", icon: Crown },
  ],
  customer: [
    { name: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
    { name: "My Orders", href: "/dashboard/customer/orders", icon: ShoppingBag },
    { name: "Profile Settings", href: "/dashboard/profile", icon: Settings },
  ],
};

const DashboardLayout = ({ children, user }) => {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const role = user?.role || "customer";
  const links = navigation[role] || navigation.customer;

  const dashboardTitle = {
    admin: "Admin Dashboard",
    vendor: "Vendor Dashboard",
    customer: "Customer Dashboard",
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    window.location.href = "/sign-in";
  };

  return (
    <div className="min-h-screen bg-[#fffaf2] lg:flex">
      {sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          aria-label="Close sidebar"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#211d1b] text-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <Link href="/" className="text-2xl font-extrabold">
            <span className="text-[#f47b35]">🍕</span> PizzaHub
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-6 py-7">
          <p className="text-xs font-semibold uppercase tracking-[3px] text-gray-400">
            {role} Menu
          </p>
        </div>

        <nav className="flex-1 space-y-2 px-4">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-[#e74725] text-white shadow-lg"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-300 hover:bg-red-500/15 hover:text-red-300"
          >
            <LogOut size={19} />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-orange-100 bg-white/95 px-4 backdrop-blur-md md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-[#29211d] hover:bg-orange-50 lg:hidden"
            >
              <Menu size={23} />
            </button>

            <div>
              <h1 className="text-lg font-bold text-[#29211d] md:text-xl">
                {dashboardTitle[role]}
              </h1>
              <p className="hidden text-xs text-[#76685f] sm:block">
                Manage your PizzaHub account and activities
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold text-[#29211d]">
                {user?.name || "User"}
              </p>
              <p className="text-xs capitalize text-[#76685f]">{role}</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#fce9dc] font-bold text-[#e74725]">
              {user?.image ? (
                <img
                  src={user.image}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                (user?.name || "U").charAt(0).toUpperCase()
              )}
            </div>
          </div>
        </header>

        <main className="min-h-[calc(100vh-80px)] p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
