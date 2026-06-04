import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarClock,
  ChartLine,
  CheckCircle2,
  Circle,
  FileText,
  Sparkles
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    fig: "Fig 01",
    eyebrow: "Parsing",
    icon: FileText,
    title: (
      <>
        Drop a PDF,{" "}
        <span className="italic font-serif">get a semester.</span>
      </>
    ),
    description:
      "Upload course syllabi and PantherPartner extracts grading categories, deadlines, and credit hours automatically. Review the structure before it lands on your dashboard."
  },
  {
    fig: "Fig 02",
    eyebrow: "Deadlines",
    icon: CalendarClock,
    title: (
      <>
        Never miss a date —{" "}
        <span className="italic font-serif">across every course.</span>
      </>
    ),
    description:
      "One timeline of everything due. Color-coded urgency, one-click toggle to mark items submitted, and zero spreadsheet drift."
  },
  {
    fig: "Fig 03",
    eyebrow: "Simulation",
    icon: ChartLine,
    title: (
      <>
        See the recovery path{" "}
        <span className="italic font-serif">before grades post.</span>
      </>
    ),
    description:
      "Plug in what-if scores and watch your projected cumulative GPA update live. Find the exact assignments that move the needle."
  }
];

const workflow = [
  {
    step: "01",
    title: "Upload the syllabus",
    description: "Drop course PDFs to extract deadlines, weights, and assignments."
  },
  {
    step: "02",
    title: "Confirm the structure",
    description: "Review the parsed course and tweak before saving to your dashboard."
  },
  {
    step: "03",
    title: "Track and simulate",
    description: "Update grades inline; the GPA simulator updates the moment you do."
  }
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background bg-grain text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5 text-base font-semibold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground text-background">
              <BookOpen className="h-4 w-4" />
            </span>
            PantherPartner
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            <Link
              href="#features"
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Product
            </Link>
            <Link
              href="#workflow"
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              How it works
            </Link>
            <Link
              href="/pricing"
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Pricing
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link href="/auth">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/dashboard">
                Open app <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 grid-bg" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-24 text-center lg:pt-28">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
            <Sparkles className="h-3 w-3" />
            <span>Built for college students. No setup, no spreadsheets.</span>
          </div>
          <h1 className="mx-auto max-w-4xl text-[44px] font-semibold leading-[1.02] tracking-[-0.03em] text-balance md:text-[68px] lg:text-[78px]">
            Your semester,{" "}
            <span className="font-serif italic font-normal">organized</span>
            <br />
            before <span className="font-serif italic font-normal">week one</span>.
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Upload syllabi. Watch deadlines, grading weights, and projected GPA fall into
            place — without spreadsheets, sticky notes, or guessing what&apos;s next.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/dashboard">
                Open the app <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#features">See how it works</Link>
            </Button>
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            <span className="font-mono uppercase tracking-[0.18em]">Free demo</span> — no account, no
            credit card.
          </p>
        </div>

        {/* Hero preview card */}
        <div className="relative mx-auto -mt-2 max-w-6xl px-6 pb-24">
          <Card className="overflow-hidden border-border/70 shadow-[0_30px_60px_-24px_rgba(22,21,18,0.18)]">
            <div className="grid gap-0 md:grid-cols-[1.15fr_0.85fr]">
              <div className="border-b border-border/70 p-7 md:border-b-0 md:border-r">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Summer 2026
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                      3 courses · 10 credits
                    </h3>
                  </div>
                  <span className="rounded-full border border-foreground/15 bg-background px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Fig 00
                  </span>
                </div>

                <div className="space-y-2.5">
                  {[
                    { code: "CHEM 201", name: "Organic Chemistry I", grade: "A−", pct: 88, color: "#d97757" },
                    { code: "PSYCH 101", name: "Intro to Psychology", grade: "B+", pct: 72, color: "#5b9c7a" },
                    { code: "ENGL 301", name: "American Literature", grade: "A", pct: 93, color: "#7b6cae" }
                  ].map((course) => (
                    <div
                      key={course.code}
                      className="flex items-center justify-between rounded-2xl border border-border/70 bg-background/60 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: course.color }}
                        />
                        <div>
                          <p className="font-mono text-xs uppercase text-muted-foreground">
                            {course.code}
                          </p>
                          <p className="text-sm font-medium">{course.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-28 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-foreground/80"
                            style={{ width: `${course.pct}%` }}
                          />
                        </div>
                        <span className="w-7 text-right font-mono text-sm font-semibold">
                          {course.grade}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-7">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Upcoming
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight">
                      Next deadlines
                    </h3>
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { title: "Problem Set 3", code: "CHEM 201", due: "in 2 days", urgent: true, done: false },
                    { title: "Reading Quiz 4", code: "PSYCH 101", due: "in 3 days", urgent: true, done: false },
                    { title: "Essay — Whitman", code: "ENGL 301", due: "in 7 days", urgent: false, done: false },
                    { title: "Problem Set 2", code: "CHEM 201", due: "submitted", urgent: false, done: true }
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background/60 px-3 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        {item.done ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        ) : (
                          <Circle className="h-5 w-5 text-muted-foreground" />
                        )}
                        <div>
                          <p className="text-sm font-medium">{item.title}</p>
                          <p className="font-mono text-[11px] uppercase text-muted-foreground">
                            {item.code}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-xs font-medium ${
                          item.urgent
                            ? "text-destructive"
                            : item.done
                            ? "text-emerald-600"
                            : "text-muted-foreground"
                        }`}
                      >
                        {item.due}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-16 max-w-3xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Built for the semester
          </p>
          <h2 className="text-4xl font-semibold tracking-[-0.02em] text-balance md:text-[52px] md:leading-[1.05]">
            Everything you need.{" "}
            <span className="font-serif italic font-normal">Nothing you don&apos;t.</span>
          </h2>
        </div>

        <div className="space-y-20">
          {features.map((feature) => (
            <div
              key={feature.eyebrow}
              className="grid items-center gap-10 md:grid-cols-[1fr_0.9fr]"
            >
              <div>
                <p className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  <span className="h-1 w-1 rounded-full bg-foreground/40" />
                  {feature.eyebrow}
                </p>
                <h3 className="text-3xl font-semibold tracking-[-0.02em] md:text-[40px] md:leading-[1.08]">
                  {feature.title}
                </h3>
                <p className="mt-4 max-w-lg text-base text-muted-foreground md:text-lg">
                  {feature.description}
                </p>
                <Link
                  href="/dashboard"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
                >
                  Try it now <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <Card className="relative overflow-hidden">
                <div className="absolute right-4 top-4">
                  <span className="rounded-full border border-foreground/15 bg-background px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {feature.fig}
                  </span>
                </div>
                <CardContent className="flex h-72 items-center justify-center p-8">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-foreground text-background animate-float-slow">
                    <feature.icon className="h-9 w-9" strokeWidth={1.4} />
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 max-w-3xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Workflow
          </p>
          <h2 className="text-4xl font-semibold tracking-[-0.02em] text-balance md:text-[52px] md:leading-[1.05]">
            From syllabi to clarity{" "}
            <span className="font-serif italic font-normal">in three steps.</span>
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-border/70 bg-border/70 md:grid-cols-3">
          {workflow.map((item) => (
            <div key={item.step} className="bg-card p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Step {item.step}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground md:text-base">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Card className="relative overflow-hidden border-foreground/20 bg-foreground text-background">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-background/[0.06] blur-3xl" />
          <div className="pointer-events-none absolute -left-10 -bottom-20 h-72 w-72 rounded-full bg-background/[0.04] blur-3xl" />
          <CardContent className="relative px-10 py-16 text-center md:px-16">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-background/60">
              Ready when you are
            </p>
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-[-0.02em] text-balance md:text-5xl md:leading-[1.05]">
              Open the dashboard.{" "}
              <span className="font-serif italic font-normal">Drop a syllabus.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-background/70 md:text-lg">
              No credit card. No setup. The whole semester in a few clicks.
            </p>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="mt-8 border-background/30 bg-background text-foreground hover:bg-background/90"
            >
              <Link href="/dashboard">
                Open the app <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/70 bg-background/50">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2.5 font-semibold">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground text-background">
                  <BookOpen className="h-4 w-4" />
                </span>
                PantherPartner
              </div>
              <p className="mt-2 text-sm text-muted-foreground">The semester, organized.</p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
              <Link href="/dashboard" className="transition-colors hover:text-foreground">
                Dashboard
              </Link>
              <Link href="/pricing" className="transition-colors hover:text-foreground">
                Pricing
              </Link>
              <Link href="#features" className="transition-colors hover:text-foreground">
                Features
              </Link>
            </div>
          </div>
          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            © {new Date().getFullYear()} PantherPartner — Demo build
          </p>
        </div>
      </footer>
    </main>
  );
}
