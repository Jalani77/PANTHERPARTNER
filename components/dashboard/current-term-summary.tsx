import { BookOpen, CalendarDays } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Course, Term } from "@/lib/types";

function getProgress(term: Term | null) {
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

export function CurrentTermSummary({
  term,
  courses
}: {
  term: Term | null;
  courses: Course[];
}) {
  const credits = courses.reduce((sum, course) => sum + Number(course.credit_hours), 0);
  const progress = getProgress(term);

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Current term</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              {term ? term.term_name : "No active term yet"}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {credits} credits active across {courses.length} course{courses.length === 1 ? "" : "s"}.
            </p>
          </div>
          <div className="rounded-2xl border bg-background p-3">
            <BookOpen className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-7">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              Term progress
            </span>
            <span className="font-medium">{progress}%</span>
          </div>
          <Progress value={progress} />
        </div>
      </CardContent>
    </Card>
  );
}
