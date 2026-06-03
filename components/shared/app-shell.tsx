import Link from "next/link";
import { GraduationCap } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { UserProfile } from "@/lib/types";

export function AppShell({
  profile,
  children
}: {
  profile: UserProfile | null;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border bg-card">
              <GraduationCap className="h-4 w-4" />
            </span>
            Pantherparnter
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <Link className="transition-colors hover:text-foreground" href="/dashboard">
              Dashboard
            </Link>
            <Link className="transition-colors hover:text-foreground" href="/dashboard/simulator">
              GPA Simulator
            </Link>
            <Link className="transition-colors hover:text-foreground" href="/pricing">
              Pricing
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            {profile ? (
              <span className="rounded-full border bg-card px-3 py-1 text-xs font-medium capitalize">
                {profile.subscription_tier}
              </span>
            ) : null}
            <Button asChild variant="outline" size="sm">
              <Link href="/auth">Account</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
