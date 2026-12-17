"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

const AppShell = ({ children }) => {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");

  return (
    <>
      {!isDashboard && <Navbar />}

      <main className="flex-1">
        {children}
      </main>

      {!isDashboard && <Footer />}
    </>
  );
};

export default AppShell;
