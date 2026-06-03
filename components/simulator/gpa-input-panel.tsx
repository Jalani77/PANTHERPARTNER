"use client";

import { useTransition } from "react";

import { updateGpaBaseline } from "@/app/actions/simulator";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  const [isPending, startTransition] = useTransition();

  function saveBaseline() {
    startTransition(() => {
      void updateGpaBaseline({
        current_cumulative_gpa: priorGpa,
        total_credits_earned: priorCredits
      });
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Historical baseline</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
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
        <Button type="button" variant="outline" onClick={saveBaseline} disabled={isPending}>
          {isPending ? "Saving..." : "Save baseline"}
        </Button>
      </CardContent>
    </Card>
  );
}
