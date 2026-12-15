import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import MenuDetails from "@/components/menu/MenuDetails";

const MenuDetailsPage = async ({ params }) => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");

  if (user.role !== "customer") {
    redirect("/dashboard");
  }

  const { id } = await params;

  return <MenuDetails itemId={id} />;
};

export default MenuDetailsPage;