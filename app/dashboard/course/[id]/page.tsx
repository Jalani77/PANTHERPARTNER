import Link from "next/link";
import { notFound } from "next/navigation";

import { AssignmentGradeTable } from "@/components/course/assignment-grade-table";
import { GradingBreakdown } from "@/components/course/grading-breakdown";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export default async function CourseDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();
  const supabase = await createClient();

  const [{ data: course }, { data: categories }, { data: assignments }] = await Promise.all([
    supabase.from("courses").select("*").eq("id", id).eq("user_id", user.id).single(),
    supabase
      .from("grading_categories")
      .select("*")
      .eq("course_id", id)
      .order("weight_percentage", { ascending: false }),
    supabase
      .from("assignments")
      .select("*")
      .eq("course_id", id)
      .eq("user_id", user.id)
      .order("due_date", { ascending: true })
  ]);

  if (!course) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow={course.course_code}
        title={course.course_name}
        description={`${course.credit_hours} credits · Update earned points inline to refresh your projected standing.`}
        actions={
          <Button asChild variant="outline">
            <Link href="/dashboard">Back to dashboard</Link>
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <GradingBreakdown categories={categories ?? []} />
        <AssignmentGradeTable categories={categories ?? []} assignments={assignments ?? []} />
      </div>
    </>
  );
}
