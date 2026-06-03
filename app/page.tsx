import Link from "next/link";
import { ArrowRight, CalendarCheck, FileText, TrendingUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: FileText,
    title: "Parse every syllabus",
    description: "Turn course PDFs into structured grading categories, assignments, and dates."
  },
  {
    icon: CalendarCheck,
    title: "See what matters next",
    description: "One chronological list merges upcoming deadlines across your active term."
  },
  {
    icon: TrendingUp,
    title: "Plan a GPA comeback",
    description: "Simulate assignment outcomes and see exactly how your cumulative GPA changes."
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6">
        <header className="flex items-center justify-between">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            Pantherparnter
          </Link>
          <nav className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/pricing">Pricing</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/auth">Sign in</Link>
            </Button>
          </nav>
        </header>

        <div className="grid flex-1 items-center gap-10 py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              SyllabusOS for college students
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold tracking-[-0.04em] text-balance md:text-7xl">
              Your semester, reduced to the next right move.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Upload syllabi, track deadlines, edit grades, and model the path back to the GPA
              threshold that matters.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/auth">
                  Start organizing <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/dashboard">Open dashboard</Link>
              </Button>
            </div>
          </div>

          <Card className="bg-card/90">
            <CardContent className="p-6">
              <div className="rounded-2xl border bg-background p-5">
                <p className="text-sm font-medium text-muted-foreground">Summer 2026</p>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <p className="text-4xl font-semibold tracking-tight">12</p>
                    <p className="text-sm text-muted-foreground">credits active</p>
                  </div>
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                    68% complete
                  </span>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {["Final project proposal", "Discussion post 8", "Anthropology quiz"].map(
                  (item, index) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-xl border bg-white px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-medium">{item}</p>
                        <p className="text-xs text-muted-foreground">
                          Due in {index + 1} day{index === 0 ? "" : "s"}
                        </p>
                      </div>
                      <div className="h-5 w-5 rounded-full border" />
                    </div>
                  )
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 pb-10 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardContent className="p-6">
                <feature.icon className="mb-5 h-5 w-5" />
                <h2 className="font-semibold">{feature.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
