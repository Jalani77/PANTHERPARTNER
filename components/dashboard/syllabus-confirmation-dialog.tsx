"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import type { ParsedSyllabusObject } from "@/lib/ai/syllabus-schema";
import {
  newId,
  saveUploadedCourse,
  type DemoAssignment,
  type DemoCourse,
  type DemoTerm
} from "@/lib/demo-store";

const COURSE_COLORS = ["#d97757", "#5b9c7a", "#7b6cae", "#5b86b8", "#c9a04a", "#a25f88"];

function today() {
  return new Date().toISOString().slice(0, 10);
}

function fourMonthsFromToday() {
  const date = new Date();
  date.setMonth(date.getMonth() + 4);
  return date.toISOString().slice(0, 10);
}

export function SyllabusConfirmationDialog({
  syllabus,
  terms,
  open,
  onOpenChange
}: {
  syllabus: ParsedSyllabusObject | null;
  terms: DemoTerm[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [selectedTermId, setSelectedTermId] = useState(terms[0]?.id ?? "new");
  const [termName, setTermName] = useState("Imported Term");
  const [startDate, setStartDate] = useState(today());
  const [endDate, setEndDate] = useState(fourMonthsFromToday());

  const weightTotal = useMemo(
    () =>
      syllabus?.grading_categories.reduce(
        (sum, category) => sum + category.weight_percentage,
        0
      ) ?? 0,
    [syllabus]
  );

  if (!syllabus) {
    return null;
  }

  function save() {
    if (!syllabus) return;
    setIsSaving(true);

    const courseId = newId("course");
    const termId = selectedTermId === "new" ? newId("term") : selectedTermId;

    const categoryIdByName = new Map<string, string>();
    const categories = syllabus.grading_categories.map((category) => {
      const id = newId("cat");
      categoryIdByName.set(category.category_name.toLowerCase(), id);
      return {
        id,
        category_name: category.category_name,
        weight_percentage: category.weight_percentage
      };
    });

    const fallbackCategoryId = categories[0]?.id ?? newId("cat");

    const assignments: DemoAssignment[] = syllabus.assignments.map((assignment) => {
      const categoryId =
        categoryIdByName.get(assignment.category_name.toLowerCase()) ?? fallbackCategoryId;
      return {
        id: newId("a"),
        title: assignment.title,
        due_date: assignment.due_date,
        category_id: categoryId,
        category_name: assignment.category_name,
        points_possible: assignment.points_possible,
        points_earned: null,
        status: "pending"
      };
    });

    const course: DemoCourse = {
      id: courseId,
      term_id: termId,
      course_code: syllabus.course_code,
      course_name: syllabus.course_name,
      credit_hours: syllabus.credit_hours,
      color: COURSE_COLORS[Math.floor(Math.random() * COURSE_COLORS.length)],
      grading_categories: categories,
      assignments
    };

    saveUploadedCourse(course);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("pantherpartner:courses-updated"));
    }

    onOpenChange(false);
    setIsSaving(false);
    router.push(`/dashboard/course/${courseId}`);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirm extracted syllabus</DialogTitle>
          <DialogDescription>
            Review the structure before saving it to your dashboard. You can edit details after saving.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <div className="rounded-2xl border bg-background p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Course
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              <span className="font-mono text-sm uppercase tracking-wide text-muted-foreground">
                {syllabus.course_code}
              </span>
              <span className="mx-2 text-muted-foreground">·</span>
              {syllabus.course_name}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">{syllabus.credit_hours} credits</p>
          </div>

          <div className="space-y-2">
            <Label>Term</Label>
            <Select value={selectedTermId} onValueChange={setSelectedTermId}>
              <SelectTrigger>
                <SelectValue placeholder="Select term" />
              </SelectTrigger>
              <SelectContent>
                {terms.map((term) => (
                  <SelectItem key={term.id} value={term.id}>
                    {term.term_name}
                  </SelectItem>
                ))}
                <SelectItem value="new">Create new term</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {selectedTermId === "new" ? (
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-2 sm:col-span-3">
                <Label htmlFor="term-name">Term name</Label>
                <Input
                  id="term-name"
                  value={termName}
                  onChange={(event) => setTermName(event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="start-date">Start</Label>
                <Input
                  id="start-date"
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="end-date">End</Label>
                <Input
                  id="end-date"
                  type="date"
                  value={endDate}
                  onChange={(event) => setEndDate(event.target.value)}
                />
              </div>
            </div>
          ) : null}

          <div>
            <div className="mb-2 flex items-center justify-between">
              <h4 className="text-sm font-semibold">Grading weights</h4>
              <span className="font-mono text-xs text-muted-foreground">{weightTotal}% total</span>
            </div>
            <div className="divide-y rounded-2xl border">
              {syllabus.grading_categories.map((category) => (
                <div
                  key={category.category_name}
                  className="flex items-center justify-between px-4 py-2.5 text-sm"
                >
                  <span>{category.category_name}</span>
                  <span className="font-mono font-medium">{category.weight_percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            {syllabus.assignments.length} assignment
            {syllabus.assignments.length === 1 ? "" : "s"} will be created.
          </p>
        </div>

        <DialogFooter>
          <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" onClick={save} disabled={isSaving}>
            {isSaving ? "Saving..." : "Save course"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
