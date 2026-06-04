import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { UserProfile } from "@/lib/types";

function Logo() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M4 6.5C4 4.567 5.567 3 7.5 3H16.5C18.433 3 20 4.567 20 6.5V17.5C20 19.433 18.433 21 16.5 21H7.5C5.567 21 4 19.433 4 17.5V6.5Z"
        fill="currentColor"
      />
      <path
        d="M8 8H16M8 12H16M8 16H13"
        stroke="var(--color-background)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AppShell({
  profile,
  children
}: {
  profile: UserProfile | null;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background bg-grain">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 font-semibold tracking-tight"
          >
            <span className="flex h-7 w-7 items-center justify-center text-foreground">
              <Logo />
            </span>
            <span>PantherPartner</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            <Link
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              href="/dashboard"
            >
              Dashboard
            </Link>
            <Link
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              href="/dashboard/simulator"
            >
              GPA Simulator
            </Link>
            <Link
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              href="/pricing"
            >
              Pricing
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            {profile ? (
              <span className="hidden rounded-full border border-border/70 bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:inline-flex">
                {profile.subscription_tier}
              </span>
            ) : null}
            <Button asChild variant="outline" size="sm">
              <Link href="/auth">Account</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12">{children}</main>
      <footer className="mx-auto mt-16 max-w-7xl border-t border-border/60 px-6 py-8">
        <div className="flex flex-col items-start justify-between gap-3 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} PantherPartner. The semester, organized.</p>
          <p className="font-mono uppercase tracking-[0.18em]">Demo build</p>
        </div>
      </footer>
    </div>
  );
}
