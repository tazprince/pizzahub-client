
import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import VendorDashboard from "@/components/dashboard/VendorDashboard";

const VendorDashboardPage = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");

  if (user.role !== "vendor") {
    redirect("/dashboard");
  }

  return <VendorDashboard userName={user.name} />;
};

export default VendorDashboardPage;
