import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import AdminMenu from "@/components/dashboard/AdminMenu";

const AdminMenuPage = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");
  if (user.role !== "admin") redirect("/dashboard");

  return <AdminMenu />;
};

export default AdminMenuPage;