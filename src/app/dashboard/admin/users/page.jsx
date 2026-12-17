
import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import AdminUsers from "@/components/dashboard/AdminUsers";

const AdminUsersPage = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");
  if (user.role !== "admin") redirect("/dashboard");

  return <AdminUsers />;
};

export default AdminUsersPage;
