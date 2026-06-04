import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { DemoGradingCategory } from "@/lib/demo-store";

export function GradingBreakdown({ categories }: { categories: DemoGradingCategory[] }) {
  const total = categories.reduce((sum, c) => sum + c.weight_percentage, 0);

  return (
    <Card>
      <CardContent className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Grading
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight">Weights breakdown</h3>
          </div>
          <span className="font-mono text-xs text-muted-foreground">{total}%</span>
        </div>

        <div className="space-y-4">
          {categories.length === 0 ? (
            <p className="text-sm text-muted-foreground">No grading categories yet.</p>
          ) : (
            categories.map((category) => (
              <div key={category.id}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium">{category.category_name}</span>
                  <span className="font-mono text-muted-foreground">
                    {category.weight_percentage}%
                  </span>
                </div>
                <Progress value={category.weight_percentage} />
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
