"use client";

import { useOptimistic, useTransition } from "react";
import { CheckCircle2, Circle } from "lucide-react";

import { updateAssignmentStatus } from "@/app/actions/assignments";
import { Button } from "@/components/ui/button";
import type { AssignmentStatus } from "@/lib/types";

export function AssignmentStatusToggle({
  assignmentId,
  status
}: {
  assignmentId: string;
  status: AssignmentStatus;
}) {
  const [isPending, startTransition] = useTransition();
  const [optimisticStatus, setOptimisticStatus] = useOptimistic(status);
  const completed = optimisticStatus === "submitted" || optimisticStatus === "graded";

  function toggleStatus() {
    const nextStatus: AssignmentStatus = completed ? "pending" : "submitted";
    setOptimisticStatus(nextStatus);
    startTransition(() => {
      void updateAssignmentStatus({
        assignment_id: assignmentId,
        status: nextStatus
      });
    });
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      disabled={isPending}
      onClick={toggleStatus}
      aria-label={completed ? "Mark incomplete" : "Mark submitted"}
    >
      {completed ? (
        <CheckCircle2 className="h-5 w-5 text-green-700" />
      ) : (
        <Circle className="h-5 w-5 text-muted-foreground" />
      )}
    </Button>
  );
}
