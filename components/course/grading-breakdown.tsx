import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { GradingCategory } from "@/lib/types";

export function GradingBreakdown({ categories }: { categories: GradingCategory[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Grading breakdown</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {categories.length === 0 ? (
          <p className="text-sm text-muted-foreground">No grading categories yet.</p>
        ) : (
          categories.map((category) => (
            <div key={category.id}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium">{category.category_name}</span>
                <span className="text-muted-foreground">{category.weight_percentage}%</span>
              </div>
              <Progress value={category.weight_percentage} />
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
