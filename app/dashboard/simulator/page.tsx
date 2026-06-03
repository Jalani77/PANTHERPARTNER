import { ProjectionTable, type SimulatorCourse } from "@/components/simulator/projection-table";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { requireSubscription } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export default async function SimulatorPage() {
  const profile = await requireSubscription("pro");
  const supabase = await createClient();

  const [{ data: courses }, { data: categories }, { data: assignments }] = await Promise.all([
    supabase.from("courses").select("*").eq("user_id", profile.id).order("created_at"),
    supabase.from("grading_categories").select("*"),
    supabase.from("assignments").select("*").eq("user_id", profile.id).order("due_date")
  ]);

  const simulatorCourses: SimulatorCourse[] = (courses ?? []).map((course) => ({
    ...course,
    categories: (categories ?? []).filter((category) => category.course_id === course.id),
    assignments: (assignments ?? []).filter((assignment) => assignment.course_id === course.id)
  }));

  return (
    <>
      <PageHeader
        eyebrow="GPA simulator"
        title="Model the recovery path before grades post."
        description="Update what-if assignment scores and see how current courses combine with your historical GPA baseline."
      />

      {simulatorCourses.length === 0 ? (
        <EmptyState
          title="No courses to simulate"
          description="Create a course from a syllabus before modeling GPA impact."
          action={
            <Button asChild>
              <a href="/dashboard">Upload syllabus</a>
            </Button>
          }
        />
      ) : (
        <ProjectionTable profile={profile} courses={simulatorCourses} />
      )}
    </>
  );
}
