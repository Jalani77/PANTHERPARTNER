"use client";

import { useMemo, useState, useTransition } from "react";

import { updateAssignmentGrade } from "@/app/actions/assignments";
import { CourseGradeProgress } from "@/components/course/course-grade-progress";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import type { Assignment, GradingCategory } from "@/lib/types";
import { formatDate } from "@/lib/utils";

type EditableAssignment = Assignment & {
  draft_points_earned: string;
};

export function AssignmentGradeTable({
  categories,
  assignments
}: {
  categories: GradingCategory[];
  assignments: Assignment[];
}) {
  const [isPending, startTransition] = useTransition();
  const [rows, setRows] = useState<EditableAssignment[]>(
    assignments.map((assignment) => ({
      ...assignment,
      draft_points_earned: assignment.points_earned?.toString() ?? ""
    }))
  );
  const categoryById = useMemo(
    () => new Map(categories.map((category) => [category.id, category.category_name])),
    [categories]
  );
  const calculatedAssignments = rows.map((row) => ({
    ...row,
    points_earned: row.draft_points_earned === "" ? null : Number(row.draft_points_earned)
  }));

  function updateDraft(assignmentId: string, value: string) {
    setRows((currentRows) =>
      currentRows.map((row) =>
        row.id === assignmentId ? { ...row, draft_points_earned: value } : row
      )
    );
  }

  function persistGrade(row: EditableAssignment) {
    const pointsEarned = row.draft_points_earned === "" ? null : Number(row.draft_points_earned);

    if (pointsEarned !== null && !Number.isFinite(pointsEarned)) {
      return;
    }

    startTransition(() => {
      void updateAssignmentGrade({
        assignment_id: row.id,
        course_id: row.course_id,
        points_earned: pointsEarned
      });
    });
  }

  return (
    <div className="space-y-6">
      <CourseGradeProgress categories={categories} assignments={calculatedAssignments} />
      <div className="rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Assignment</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Due</TableHead>
              <TableHead className="text-right">Possible</TableHead>
              <TableHead className="w-36 text-right">Earned</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((assignment) => (
              <TableRow key={assignment.id}>
                <TableCell className="font-medium">{assignment.title}</TableCell>
                <TableCell className="text-muted-foreground">
                  {categoryById.get(assignment.category_id) ?? "Uncategorized"}
                </TableCell>
                <TableCell className="text-muted-foreground">{formatDate(assignment.due_date)}</TableCell>
                <TableCell className="text-right">{assignment.points_possible}</TableCell>
                <TableCell>
                  <Input
                    className="text-right"
                    inputMode="decimal"
                    disabled={isPending}
                    value={assignment.draft_points_earned}
                    placeholder="-"
                    onChange={(event) => updateDraft(assignment.id, event.target.value)}
                    onBlur={() => persistGrade(assignment)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
