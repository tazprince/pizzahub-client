import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import { UserRound, ShoppingBag, MapPin } from "lucide-react";

const CustomerDashboard = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");

  if (user.role !== "customer") {
    redirect("/dashboard");
  }

  return (
    <section className="min-h-screen bg-[#fffaf2] px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-[#29211d] p-8 text-white">
          <p className="text-sm text-orange-200">Customer Dashboard</p>

          <h1 className="mt-3 text-3xl font-bold">
            Welcome, {user.name}!
          </h1>

          <p className="mt-2 text-orange-100">
            Manage your pizza orders and account.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-orange-100 bg-white p-6">
            <ShoppingBag className="text-[#e74725]" size={30} />
            <h2 className="mt-4 font-bold text-[#29211d]">
              My Orders
            </h2>
            <p className="mt-2 text-sm text-[#51443d]">
              View and track your orders.
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-6">
            <MapPin className="text-[#e74725]" size={30} />
            <h2 className="mt-4 font-bold text-[#29211d]">
              Delivery Address
            </h2>
            <p className="mt-2 text-sm text-[#51443d]">
              Manage your delivery information.
            </p>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-6">
            <UserRound className="text-[#e74725]" size={30} />
            <h2 className="mt-4 font-bold text-[#29211d]">
              My Profile
            </h2>
            <p className="mt-2 text-sm text-[#51443d]">
              View your account details.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerDashboard;