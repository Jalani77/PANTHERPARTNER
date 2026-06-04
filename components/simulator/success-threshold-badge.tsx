import { BadgeCheck } from "lucide-react";

export function SuccessThresholdBadge({ gpa }: { gpa: number }) {
  const threshold = gpa >= 2.5 ? "2.5" : gpa >= 2 ? "2.0" : null;

  if (!threshold) {
    return null;
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-full border bg-green-50 px-3 py-1 text-sm font-medium text-green-800">
      <BadgeCheck className="h-4 w-4" />
      Clears {threshold}
    </div>
  );
}
