"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";

import {
  DEMO_COURSES,
  updateUploadedAssignment,
  type DemoAssignmentStatus
} from "@/lib/demo-store";
import { cn } from "@/lib/utils";

export function AssignmentStatusToggle({
  assignmentId,
  courseId,
  status
}: {
  assignmentId: string;
  courseId: string;
  status: DemoAssignmentStatus;
}) {
  const [current, setCurrent] = useState<DemoAssignmentStatus>(status);

  useEffect(() => {
    setCurrent(status);
  }, [status]);

  const completed = current === "submitted" || current === "graded";

  function toggleStatus(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    const next: DemoAssignmentStatus = completed ? "pending" : "submitted";
    setCurrent(next);

    const seeded = DEMO_COURSES.find((c) => c.id === courseId);
    if (seeded) {
      seeded.assignments = seeded.assignments.map((a) =>
        a.id === assignmentId ? { ...a, status: next } : a
      );
    }
    updateUploadedAssignment(courseId, assignmentId, { status: next });

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("pantherpartner:courses-updated"));
    }
  }

  return (
    <button
      type="button"
      onClick={toggleStatus}
      aria-label={completed ? "Mark incomplete" : "Mark submitted"}
      className={cn(
        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
        "hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      )}
    >
      {completed ? (
        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
      ) : (
        <Circle className="h-5 w-5 text-muted-foreground" />
      )}
    </button>
  );
}
