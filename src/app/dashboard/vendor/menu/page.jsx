
import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import VendorMenu from "@/components/dashboard/VendorMenu";

const VendorMenuPage = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");
  if (user.role !== "vendor") redirect("/dashboard");

  return <VendorMenu />;
};

export default VendorMenuPage;
