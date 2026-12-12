import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import { Store, Pizza, ClipboardList } from "lucide-react";

const VendorDashboard = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");

  if (user.role !== "vendor") {
    redirect("/dashboard");
  }

  return (
    <section className="min-h-screen bg-[#fffaf2] px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-[#29211d] p-8 text-white">
          <p className="text-sm text-orange-200">Vendor Dashboard</p>

          <h1 className="mt-3 text-3xl font-bold">
            Welcome, {user.name}!
          </h1>

          <p className="mt-2 text-orange-100">
            Manage your restaurant, menu and customer orders.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-orange-100 bg-white p-6">
            <Store className="text-[#e74725]" size={30} />
            <h2 className="mt-4 font-bold text-[#29211d]">
              Restaurant Profile
            </h2>
            <p className="mt-2 text-sm text-[#51443d]">
              Manage your restaurant information.
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-6">
            <Pizza className="text-[#e74725]" size={30} />
            <h2 className="mt-4 font-bold text-[#29211d]">
              Manage Menu
            </h2>
            <p className="mt-2 text-sm text-[#51443d]">
              Add, edit and manage your pizza items.
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-6">
            <ClipboardList className="text-[#e74725]" size={30} />
            <h2 className="mt-4 font-bold text-[#29211d]">
              Customer Orders
            </h2>
            <p className="mt-2 text-sm text-[#51443d]">
              Accept or reject incoming orders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VendorDashboard;