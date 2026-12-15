import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import AdminDashboard from "@/components/dashboard/AdminDashboard";

const AdminDashboardPage = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");
  if (user.role !== "admin") redirect("/dashboard");

  return <AdminDashboard userName={user.name} />;
};

export default AdminDashboardPage;