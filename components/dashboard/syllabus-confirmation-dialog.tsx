"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { saveParsedSyllabus } from "@/app/actions/courses";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { ParsedSyllabusObject } from "@/lib/ai/syllabus-schema";
import type { Term } from "@/lib/types";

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
  terms: Term[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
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
    if (!syllabus) {
      return;
    }

    const confirmedSyllabus = syllabus;

    startTransition(async () => {
      const result = await saveParsedSyllabus({
        syllabus: confirmedSyllabus,
        term_id: selectedTermId === "new" ? undefined : selectedTermId,
        term_name: selectedTermId === "new" ? termName : undefined,
        start_date: selectedTermId === "new" ? startDate : undefined,
        end_date: selectedTermId === "new" ? endDate : undefined
      });

      onOpenChange(false);
      router.push(`/dashboard/course/${result.courseId}`);
      router.refresh();
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirm extracted syllabus</DialogTitle>
          <DialogDescription>
            Review the structure before saving it to your dashboard.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <div className="rounded-xl border bg-background p-4">
            <p className="text-sm text-muted-foreground">Course</p>
            <h3 className="mt-1 text-lg font-semibold">
              {syllabus.course_code} · {syllabus.course_name}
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
              <span className="text-xs text-muted-foreground">{weightTotal}% total</span>
            </div>
            <div className="divide-y rounded-xl border">
              {syllabus.grading_categories.map((category) => (
                <div
                  key={category.category_name}
                  className="flex items-center justify-between px-3 py-2 text-sm"
                >
                  <span>{category.category_name}</span>
                  <span className="font-medium">{category.weight_percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            {syllabus.assignments.length} assignment{syllabus.assignments.length === 1 ? "" : "s"}{" "}
            will be created.
          </p>
        </div>

        <DialogFooter>
          <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" onClick={save} disabled={isPending}>
            {isPending ? "Saving..." : "Save course"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
