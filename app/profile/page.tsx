import { connection } from "next/server";
import { redirect } from "next/navigation";
import { getCurrentUser, getProgressSummary } from "../../lib/auth";
import ProfileExperience, { ProfileUnavailable } from "./profile-experience";

export const instant = false;

export default async function ProfilePage() {
  await connection();

  let user;
  try {
    user = await getCurrentUser();
  } catch (error) {
    console.error("Could not load the current user:", error);
    return <ProfileUnavailable />;
  }

  if (!user) redirect("/login");

  let progress: Awaited<ReturnType<typeof getProgressSummary>> | null = null;
  try {
    progress = await getProgressSummary(user.id);
  } catch (error) {
    console.error("Could not load the account progress:", error);
  }
  if (!progress) return <ProfileUnavailable />;
  return <ProfileExperience initialUser={user} progress={progress} />;
}
