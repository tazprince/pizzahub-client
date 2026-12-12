import Link from "next/link";
import { ShieldAlert } from "lucide-react";

const BlockedPage = () => {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md rounded-3xl border border-orange-100 bg-white p-10 text-center shadow-lg">
        <ShieldAlert size={48} className="mx-auto text-[#e74725]" />

        <h1 className="mt-5 text-2xl font-bold text-[#29211d]">
          Account Restricted
        </h1>

        <p className="mt-3 text-[#51443d]">
          Your account has been blocked. Please contact PizzaHub support
          for assistance.
        </p>

        <Link
          href="/"
          className="mt-6 inline-block rounded-xl bg-[#e74725] px-6 py-3 font-semibold text-white"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default BlockedPage;