"use client";

import { useMemo, useState } from "react";

import { CourseGradeProgress } from "@/components/course/course-grade-progress";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import {
  DEMO_COURSES,
  updateUploadedAssignment,
  type DemoAssignment,
  type DemoGradingCategory
} from "@/lib/demo-store";
import { formatDate } from "@/lib/utils";

type EditableAssignment = DemoAssignment & {
  draft_points_earned: string;
};

export function AssignmentGradeTable({
  courseId,
  categories,
  assignments
}: {
  courseId: string;
  categories: DemoGradingCategory[];
  assignments: DemoAssignment[];
}) {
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

    const patch = {
      points_earned: pointsEarned,
      status: pointsEarned === null ? ("pending" as const) : ("graded" as const)
    };

    const seeded = DEMO_COURSES.find((c) => c.id === courseId);
    if (seeded) {
      seeded.assignments = seeded.assignments.map((a) =>
        a.id === row.id ? { ...a, ...patch } : a
      );
    }
    updateUploadedAssignment(courseId, row.id, patch);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("pantherpartner:courses-updated"));
    }
  }

  return (
    <div className="space-y-6">
      <CourseGradeProgress categories={categories} assignments={calculatedAssignments} />
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="border-b bg-muted/30 px-6 py-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Assignments
            </p>
            <h3 className="mt-1 text-lg font-semibold tracking-tight">
              {rows.length} item{rows.length === 1 ? "" : "s"}
            </h3>
          </div>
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
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="py-10 text-center text-sm text-muted-foreground">
                    No assignments yet.
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((assignment) => (
                  <TableRow key={assignment.id}>
                    <TableCell className="font-medium">{assignment.title}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {categoryById.get(assignment.category_id) ?? assignment.category_name ?? "—"}
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {formatDate(assignment.due_date)}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {assignment.points_possible}
                    </TableCell>
                    <TableCell>
                      <Input
                        className="text-right font-mono"
                        inputMode="decimal"
                        value={assignment.draft_points_earned}
                        placeholder="—"
                        onChange={(event) => updateDraft(assignment.id, event.target.value)}
                        onBlur={() => persistGrade(assignment)}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
