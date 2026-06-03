import { AppShell } from "@/components/shared/app-shell";
import { getCurrentUserProfile, requireUser } from "@/lib/auth";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireUser();
  const profile = await getCurrentUserProfile();

  return <AppShell profile={profile}>{children}</AppShell>;
}
