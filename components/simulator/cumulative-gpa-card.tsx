import { SuccessThresholdBadge } from "@/components/simulator/success-threshold-badge";
import { Card, CardContent } from "@/components/ui/card";

export function CumulativeGpaCard({ projectedGpa }: { projectedGpa: number }) {
  return (
    <Card className="relative overflow-hidden border-foreground/40 bg-foreground text-background">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-background/[0.07] blur-3xl" />
      <CardContent className="relative p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-background/70">
              Projected cumulative GPA
            </p>
            <p className="mt-3 text-7xl font-semibold tracking-[-0.05em]">
              {projectedGpa.toFixed(2)}
            </p>
            <p className="mt-2 text-sm text-background/60">
              Across all prior + current credits
            </p>
          </div>
          <SuccessThresholdBadge gpa={projectedGpa} />
        </div>
      </CardContent>
    </Card>
  );
}
