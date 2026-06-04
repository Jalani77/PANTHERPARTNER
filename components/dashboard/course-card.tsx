import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import type { DemoCourse } from "@/lib/demo-store";

export function CourseCard({ course }: { course: DemoCourse }) {
  const pending = course.assignments.filter((a) => a.status === "pending").length;
  const graded = course.assignments.filter((a) => a.points_earned !== null).length;
  const dot = course.color ?? "#171717";

  return (
    <Link href={`/dashboard/course/${course.id}`} className="group block">
      <Card className="h-full transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: dot }}
              />
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {course.course_code}
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
          <h3 className="mt-3 line-clamp-2 text-lg font-semibold tracking-tight">
            {course.course_name}
          </h3>

          <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
            <span>{course.credit_hours} credits</span>
            <span className="font-mono">
              {graded}/{course.assignments.length} graded · {pending} due
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
