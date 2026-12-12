import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";

const DashboardPage = async () => {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (user.role === "admin") {
    redirect("/dashboard/admin");
  }

  if (user.role === "vendor") {
    redirect("/dashboard/vendor");
  }

  redirect("/dashboard/customer");
};

export default DashboardPage;