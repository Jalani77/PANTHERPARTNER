"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import { AssignmentGradeTable } from "@/components/course/assignment-grade-table";
import { GradingBreakdown } from "@/components/course/grading-breakdown";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { findCourse, type DemoCourse } from "@/lib/demo-store";

export default function CourseDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const [course, setCourse] = useState<DemoCourse | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCourse(findCourse(id) ?? null);

    function handleUpdate() {
      setCourse(findCourse(id) ?? null);
    }

    window.addEventListener("pantherpartner:courses-updated", handleUpdate);
    return () => {
      window.removeEventListener("pantherpartner:courses-updated", handleUpdate);
    };
  }, [id]);

  if (!mounted) {
    return null;
  }

  if (!course) {
    return (
      <div className="rounded-3xl border border-dashed p-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          Not found
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          We couldn&apos;t find that course
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          It may have been deleted, or your browser storage was cleared.
        </p>
        <Button asChild className="mt-6">
          <Link href="/dashboard">Back to dashboard</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow={course.course_code}
        title={
          <>
            {course.course_name}
            <span className="ml-1 italic font-serif text-muted-foreground">.</span>
          </>
        }
        description={`${course.credit_hours} credits · Edit earned points inline to refresh your projected standing.`}
        actions={
          <Button asChild variant="outline">
            <Link href="/dashboard">Back to dashboard</Link>
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <GradingBreakdown categories={course.grading_categories} />
        <AssignmentGradeTable
          courseId={course.id}
          categories={course.grading_categories}
          assignments={course.assignments}
        />
      </div>
    </>
  );
}
