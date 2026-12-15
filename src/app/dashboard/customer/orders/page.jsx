import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import CustomerOrders from "@/components/dashboard/CustomerOrders";

const CustomerOrdersPage = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");
  if (user.role !== "customer") redirect("/dashboard");

  return <CustomerOrders />;
};

export default CustomerOrdersPage;