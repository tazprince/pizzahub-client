import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

const Layout = async ({ children }) => {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  return (
    <DashboardLayout user={user}>
      {children}
    </DashboardLayout>
  );
};

export default Layout;
