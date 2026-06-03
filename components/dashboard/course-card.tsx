import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import type { Course } from "@/lib/types";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link href={`/dashboard/course/${course.id}`} className="group block">
      <Card className="h-full transition-colors group-hover:bg-muted/60">
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{course.course_code}</p>
              <h3 className="mt-2 line-clamp-2 font-semibold tracking-tight">{course.course_name}</h3>
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
          <p className="mt-6 text-sm text-muted-foreground">{course.credit_hours} credits</p>
        </CardContent>
      </Card>
    </Link>
  );
}
