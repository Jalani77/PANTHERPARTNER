import { CourseCard } from "@/components/dashboard/course-card";
import { CurrentTermSummary } from "@/components/dashboard/current-term-summary";
import { SyllabusUploadZone } from "@/components/dashboard/syllabus-upload-zone";
import { UpcomingDeadlines } from "@/components/dashboard/upcoming-deadlines";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { AssignmentWithCourse, Course, Term } from "@/lib/types";

function findCurrentTerm(terms: Term[]) {
  const now = new Date().toISOString().slice(0, 10);
  return (
    terms.find((term) => term.start_date <= now && term.end_date >= now) ??
    terms[0] ??
    null
  );
}

export default async function DashboardPage() {
  const user = await requireUser();
  const supabase = await createClient();

  const [{ data: termsData }, { data: coursesData }, { data: assignmentsData }] = await Promise.all([
    supabase.from("terms").select("*").eq("user_id", user.id).order("start_date", { ascending: false }),
    supabase.from("courses").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
    supabase
      .from("assignments")
      .select("*, courses(id, course_code, course_name)")
      .eq("user_id", user.id)
      .in("status", ["pending", "submitted"])
      .gte("due_date", new Date().toISOString())
      .order("due_date", { ascending: true })
      .limit(8)
  ]);

  const terms = termsData ?? [];
  const courses = coursesData ?? [];
  const currentTerm = findCurrentTerm(terms);
  const currentCourses = currentTerm
    ? courses.filter((course) => course.term_id === currentTerm.id)
    : courses;
  const assignments = (assignmentsData ?? []) as AssignmentWithCourse[];

  return (
    <>
      <PageHeader
        eyebrow="Dashboard"
        title="Everything due, every grade path, one calm place."
        description="Upload syllabi, keep deadlines visible, and inspect course progress without spreadsheet drift."
        actions={
          <Button asChild variant="outline">
            <a href="/dashboard/simulator">Open simulator</a>
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <CurrentTermSummary term={currentTerm} courses={currentCourses} />
          <SyllabusUploadZone terms={terms} />
        </div>
        <UpcomingDeadlines assignments={assignments} />
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Courses</h2>
          <span className="text-sm text-muted-foreground">{courses.length} total</span>
        </div>
        {courses.length === 0 ? (
          <EmptyState
            title="No courses yet"
            description="Upload a syllabus to create your first course with assignments and grading weights."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course: Course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
