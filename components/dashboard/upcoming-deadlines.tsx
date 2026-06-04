import Link from "next/link";

import { AssignmentStatusToggle } from "@/components/dashboard/assignment-status-toggle";
import { Card, CardContent } from "@/components/ui/card";
import type { DemoAssignment } from "@/lib/demo-store";
import { formatDate } from "@/lib/utils";

export type UpcomingAssignment = DemoAssignment & {
  course_id: string;
  course_code: string;
  course_name: string;
};

function daysUntil(dateString: string | null) {
  if (!dateString) return null;
  const diff = Math.ceil((new Date(dateString).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  return diff;
}

function urgencyLabel(days: number | null) {
  if (days === null) return "No date";
  if (days < 0) return "Overdue";
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return `${days}d`;
}

function urgencyClass(days: number | null) {
  if (days === null) return "text-muted-foreground";
  if (days < 0) return "text-destructive";
  if (days <= 2) return "text-destructive";
  if (days <= 5) return "text-amber-700";
  return "text-muted-foreground";
}

export function UpcomingDeadlines({ assignments }: { assignments: UpcomingAssignment[] }) {
  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              On your radar
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight">Upcoming deadlines</h3>
          </div>
          <span className="rounded-full border border-foreground/15 bg-background px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Fig 02
          </span>
        </div>

        <div className="space-y-2">
          {assignments.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border/80 p-5 text-center text-sm text-muted-foreground">
              No upcoming assignments yet. Upload a syllabus to build your list.
            </p>
          ) : (
            assignments.map((assignment) => {
              const days = daysUntil(assignment.due_date);
              return (
                <div
                  key={assignment.id}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background/50 px-3 py-2.5 transition-colors hover:border-border hover:bg-background"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <AssignmentStatusToggle
                      assignmentId={assignment.id}
                      courseId={assignment.course_id}
                      status={assignment.status}
                    />
                    <div className="min-w-0">
                      <Link
                        href={`/dashboard/course/${assignment.course_id}`}
                        className="block truncate text-sm font-medium hover:underline"
                      >
                        {assignment.title}
                      </Link>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        <span className="font-mono uppercase">{assignment.course_code}</span>
                        <span className="mx-1.5">·</span>
                        {formatDate(assignment.due_date)}
                      </p>
                    </div>
                  </div>
                  <span className={`shrink-0 font-mono text-xs font-medium ${urgencyClass(days)}`}>
                    {urgencyLabel(days)}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}
