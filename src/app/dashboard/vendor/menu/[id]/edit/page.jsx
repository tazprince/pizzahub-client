import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import EditMenuItem from "@/components/dashboard/EditMenuItem";

const EditMenuPage = async ({ params }) => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");
  if (user.role !== "vendor") redirect("/dashboard");

  const { id } = await params;

  return <EditMenuItem itemId={id} />;
};

export default EditMenuPage;