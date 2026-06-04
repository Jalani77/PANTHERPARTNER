import { SuccessThresholdBadge } from "@/components/simulator/success-threshold-badge";
import { Card, CardContent } from "@/components/ui/card";

export function CumulativeGpaCard({ projectedGpa }: { projectedGpa: number }) {
  return (
    <Card className="border-foreground">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Projected cumulative GPA</p>
            <p className="mt-3 text-6xl font-semibold tracking-[-0.05em]">{projectedGpa.toFixed(2)}</p>
          </div>
          <SuccessThresholdBadge gpa={projectedGpa} />
        </div>
      </CardContent>
    </Card>
  );
}
