import { redirect } from "next/navigation";
import getCurrentUser from "@/lib/get-current-user";
import ProfileSettings from "@/components/dashboard/ProfileSettings";

const ProfilePage = async () => {
  const user = await getCurrentUser();

  if (!user) redirect("/sign-in");

  return <ProfileSettings user={user} />;
};

export default ProfilePage;
