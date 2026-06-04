import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AuthPage() {
  return (
    <main className="relative grid min-h-screen place-items-center bg-background bg-grain px-4 py-12">
      <div className="absolute inset-0 grid-bg pointer-events-none" aria-hidden />
      <Card className="relative w-full max-w-md">
        <CardContent className="p-8">
          <div className="mb-7 flex items-center gap-2.5 text-base font-semibold">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground text-background">
              <BookOpen className="h-4 w-4" />
            </span>
            PantherPartner
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Welcome
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.02em]">
            Open the <span className="font-serif italic font-normal">demo</span>.
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            No sign-up needed for the demo. Sign-in will be available when the team
            wires up the real backend.
          </p>

          <div className="mt-7 space-y-3">
            <Button asChild className="w-full" size="lg">
              <Link href="/dashboard">
                Enter the dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full" size="lg">
              <Link href="/">Back to home</Link>
            </Button>
          </div>

          <div className="mt-7 rounded-2xl border border-dashed border-border/80 bg-background/50 p-4 text-xs text-muted-foreground">
            Full-feature demo — every screen is interactive. Uploaded syllabi and grade
            edits persist in your browser only.
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
