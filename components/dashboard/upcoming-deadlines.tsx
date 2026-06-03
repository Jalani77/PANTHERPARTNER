import Link from "next/link";

import { AssignmentStatusToggle } from "@/components/dashboard/assignment-status-toggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AssignmentWithCourse } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function UpcomingDeadlines({ assignments }: { assignments: AssignmentWithCourse[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming deadlines</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {assignments.length === 0 ? (
          <p className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
            No upcoming assignments yet. Upload a syllabus to build your list.
          </p>
        ) : (
          assignments.map((assignment) => (
            <div
              key={assignment.id}
              className="flex items-center justify-between gap-3 rounded-xl border bg-background px-3 py-2"
            >
              <div className="min-w-0">
                <Link
                  href={`/dashboard/course/${assignment.course_id}`}
                  className="block truncate text-sm font-medium hover:underline"
                >
                  {assignment.title}
                </Link>
                <p className="mt-1 truncate text-xs text-muted-foreground">
                  {assignment.courses?.course_code ?? "Course"} · {formatDate(assignment.due_date)}
                </p>
              </div>
              <AssignmentStatusToggle assignmentId={assignment.id} status={assignment.status} />
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
