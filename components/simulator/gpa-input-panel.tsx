"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function GpaInputPanel({
  priorGpa,
  priorCredits,
  onPriorGpaChange,
  onPriorCreditsChange
}: {
  priorGpa: number;
  priorCredits: number;
  onPriorGpaChange: (value: number) => void;
  onPriorCreditsChange: (value: number) => void;
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="mb-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            History
          </p>
          <h3 className="mt-1 text-xl font-semibold tracking-tight">Baseline GPA</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            From prior semesters — used to weight the projection.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="prior-gpa">Starting GPA</Label>
            <Input
              id="prior-gpa"
              inputMode="decimal"
              value={priorGpa}
              onChange={(event) => onPriorGpaChange(Number(event.target.value))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="prior-credits">Prior credits</Label>
            <Input
              id="prior-credits"
              inputMode="decimal"
              value={priorCredits}
              onChange={(event) => onPriorCreditsChange(Number(event.target.value))}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
