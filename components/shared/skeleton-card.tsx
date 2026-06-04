import { Card, CardContent } from "@/components/ui/card";

export function SkeletonCard() {
  return (
    <Card>
      <CardContent className="space-y-4 p-6">
        <div className="h-4 w-1/3 rounded-full bg-muted" />
        <div className="h-8 w-2/3 rounded-full bg-muted" />
        <div className="h-3 w-full rounded-full bg-muted" />
        <div className="h-3 w-4/5 rounded-full bg-muted" />
      </CardContent>
    </Card>
  );
}
