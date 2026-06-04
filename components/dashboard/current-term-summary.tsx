import { CalendarDays, Layers } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { DemoCourse, DemoTerm } from "@/lib/demo-store";

function getProgress(term: DemoTerm | null) {
  if (!term) {
    return 0;
  }

  const start = new Date(term.start_date).getTime();
  const end = new Date(term.end_date).getTime();
  const now = Date.now();

  if (end <= start) {
    return 0;
  }

  return Math.min(100, Math.max(0, Math.round(((now - start) / (end - start)) * 100)));
}

function getDaysRemaining(term: DemoTerm | null) {
  if (!term) {
    return null;
  }

  const end = new Date(term.end_date).getTime();
  const days = Math.ceil((end - Date.now()) / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 0;
}

export function CurrentTermSummary({
  term,
  courses
}: {
  term: DemoTerm | null;
  courses: DemoCourse[];
}) {
  const credits = courses.reduce((sum, course) => sum + Number(course.credit_hours), 0);
  const progress = getProgress(term);
  const daysRemaining = getDaysRemaining(term);

  return (
    <Card className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-foreground/[0.04] blur-2xl" />
      <CardContent className="relative p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Current term
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-[34px]">
              {term ? term.term_name : "No active term yet"}
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5" />
                {credits} credits
              </span>
              <span className="inline-flex items-center gap-1.5">
                {courses.length} course{courses.length === 1 ? "" : "s"}
              </span>
              {daysRemaining !== null ? (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {daysRemaining} days remaining
                </span>
              ) : null}
            </div>
          </div>
          <span className="rounded-full border border-foreground/15 bg-background px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Fig 01
          </span>
        </div>
        <div className="mt-8">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">Term progress</span>
            <span className="font-mono text-muted-foreground">{progress}%</span>
          </div>
          <Progress value={progress} />
        </div>
      </CardContent>
    </Card>
  );
}
