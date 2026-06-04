import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { calculateGradeRange } from "@/lib/gpa-calc";
import type { DemoAssignment, DemoGradingCategory } from "@/lib/demo-store";

export function CourseGradeProgress({
  categories,
  assignments
}: {
  categories: DemoGradingCategory[];
  assignments: DemoAssignment[];
}) {
  const range = calculateGradeRange(
    categories.map((category) => ({
      id: category.id,
      category_name: category.category_name,
      weight_percentage: Number(category.weight_percentage)
    })),
    assignments.map((assignment) => ({
      id: assignment.id,
      category_id: assignment.category_id,
      points_possible: Number(assignment.points_possible),
      points_earned:
        assignment.points_earned === null ? null : Number(assignment.points_earned)
    }))
  );

  return (
    <Card>
      <CardContent className="grid gap-8 p-6 md:grid-cols-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Current guaranteed
          </p>
          <p className="mt-3 text-5xl font-semibold tracking-[-0.03em]">
            {range.currentGuaranteedPercentage}
            <span className="text-2xl text-muted-foreground">%</span>
          </p>
          <Progress className="mt-4" value={range.currentGuaranteedPercentage} />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Maximum possible
          </p>
          <p className="mt-3 text-5xl font-semibold tracking-[-0.03em]">
            {range.maximumPossiblePercentage}
            <span className="text-2xl text-muted-foreground">%</span>
          </p>
          <Progress className="mt-4" value={range.maximumPossiblePercentage} />
        </div>
      </CardContent>
    </Card>
  );
}
