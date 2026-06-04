"use client";

import { useEffect, useState } from "react";

import { CourseCard } from "@/components/dashboard/course-card";
import { CurrentTermSummary } from "@/components/dashboard/current-term-summary";
import { SyllabusUploadZone } from "@/components/dashboard/syllabus-upload-zone";
import { UpcomingDeadlines } from "@/components/dashboard/upcoming-deadlines";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import {
  DEMO_COURSES,
  DEMO_TERMS,
  getAllCourses,
  type DemoCourse,
  type DemoTerm
} from "@/lib/demo-store";

function findCurrentTerm(terms: DemoTerm[]) {
  const now = new Date().toISOString().slice(0, 10);
  return (
    terms.find((term) => term.start_date <= now && term.end_date >= now) ??
    terms[0] ??
    null
  );
}

export default function DashboardPage() {
  const [courses, setCourses] = useState<DemoCourse[]>(DEMO_COURSES);

  useEffect(() => {
    setCourses(getAllCourses());

    function handleUpdate() {
      setCourses(getAllCourses());
    }

    window.addEventListener("storage", handleUpdate);
    window.addEventListener("pantherpartner:courses-updated", handleUpdate);

    return () => {
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener("pantherpartner:courses-updated", handleUpdate);
    };
  }, []);

  const terms = DEMO_TERMS;
  const currentTerm = findCurrentTerm(terms);
  const currentCourses = currentTerm
    ? courses.filter((course) => course.term_id === currentTerm.id)
    : courses;

  const allAssignments = courses
    .flatMap((course) =>
      course.assignments.map((assignment) => ({
        ...assignment,
        course_id: course.id,
        course_code: course.course_code,
        course_name: course.course_name
      }))
    )
    .filter((a) => a.status !== "graded" && a.due_date)
    .sort((a, b) => (a.due_date ?? "").localeCompare(b.due_date ?? ""))
    .slice(0, 8);

  return (
    <>
      <PageHeader
        eyebrow={currentTerm?.term_name ?? "Dashboard"}
        title={
          <>
            Your semester,{" "}
            <span className="italic font-serif">at a glance.</span>
          </>
        }
        description="Upload syllabi, keep deadlines visible, and watch your course standing update in real time."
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
        <UpcomingDeadlines assignments={allAssignments} />
      </div>

      <section className="mt-12">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Active courses
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
              {courses.length} course{courses.length === 1 ? "" : "s"} this term
            </h2>
          </div>
        </div>
        {courses.length === 0 ? (
          <EmptyState
            title="No courses yet"
            description="Upload a syllabus to create your first course with assignments and grading weights."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
