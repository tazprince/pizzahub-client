import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import AddMenuItem from "@/components/dashboard/AddMenuItem";

const AddMenuPage = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");
  if (user.role !== "vendor") redirect("/dashboard");

  return <AddMenuItem />;
};

export default AddMenuPage;
