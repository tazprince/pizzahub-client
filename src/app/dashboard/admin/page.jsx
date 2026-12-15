import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import { Users, Pizza, CreditCard } from "lucide-react";
import Link from "next/link";

const AdminDashboard = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");

  if (user.role !== "admin") {
    redirect("/dashboard");
  }

  return (
    <section className="min-h-screen bg-[#fffaf2] px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-[#29211d] p-8 text-white">
          <p className="text-sm text-orange-200">Admin Dashboard</p>

          <h1 className="mt-3 text-3xl font-bold">Welcome, {user.name}!</h1>

          <p className="mt-2 text-orange-100">
            Manage PizzaHub platform activities.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-orange-100 bg-white p-6">
            <Users className="text-[#e74725]" size={30} />
            <h2 className="mt-4 font-bold text-[#29211d]">Manage Users</h2>
            <p className="mt-2 text-sm text-[#51443d]">
              View and manage customer and vendor accounts.
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-6">
            <Pizza className="text-[#e74725]" size={30} />
            <h2 className="mt-4 font-bold text-[#29211d]">Review Menu Items</h2>
            <p className="mt-2 text-sm text-[#51443d]">
              Approve or reject submitted menu items.
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-6">
            <CreditCard className="text-[#e74725]" size={30} />
            <h2 className="mt-4 font-bold text-[#29211d]">Transactions</h2>
            <p className="mt-2 text-sm text-[#51443d]">
              Monitor vendor subscription transactions.
            </p>
          </div>

          <div className="mt-8">
            <Link
              href="/dashboard/admin/menu"
              className="rounded-xl bg-[#e74725] px-5 py-3 font-semibold text-white hover:bg-[#c93619]"
            >
              Manage Menu Items
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
