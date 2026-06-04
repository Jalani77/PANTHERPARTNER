"use client";

import { useEffect, useState } from "react";

import { ProjectionTable } from "@/components/simulator/projection-table";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { DEMO_COURSES, DEMO_PROFILE, getAllCourses, type DemoCourse } from "@/lib/demo-store";

export default function SimulatorPage() {
  const [courses, setCourses] = useState<DemoCourse[]>(DEMO_COURSES);

  useEffect(() => {
    setCourses(getAllCourses());

    function handleUpdate() {
      setCourses(getAllCourses());
    }

    window.addEventListener("pantherpartner:courses-updated", handleUpdate);
    return () => {
      window.removeEventListener("pantherpartner:courses-updated", handleUpdate);
    };
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="GPA simulator"
        title={
          <>
            Model the recovery path,{" "}
            <span className="italic font-serif">before grades post.</span>
          </>
        }
        description="Edit what-if assignment scores and watch your projected cumulative GPA shift in real time."
      />

      {courses.length === 0 ? (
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
        <ProjectionTable profile={DEMO_PROFILE} courses={courses} />
      )}
    </>
  );
}
