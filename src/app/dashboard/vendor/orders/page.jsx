import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import VendorOrders from "@/components/dashboard/VendorOrders";

const VendorOrdersPage = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");
  if (user.role !== "vendor") redirect("/dashboard");

  return <VendorOrders />;
};

export default VendorOrdersPage;