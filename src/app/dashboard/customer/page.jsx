import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import CustomerDashboard from "@/components/dashboard/CustomerDashboard";

const CustomerDashboardPage = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");
  if (user.role !== "customer") redirect("/dashboard");

  return <CustomerDashboard userName={user.name} />;
};

export default CustomerDashboardPage;