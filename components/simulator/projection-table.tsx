"use client";

import { useMemo, useState } from "react";

import { CumulativeGpaCard } from "@/components/simulator/cumulative-gpa-card";
import { GpaInputPanel } from "@/components/simulator/gpa-input-panel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import {
  calculateCourseGrade,
  calculateProjectedCumulativeGpa,
  DEFAULT_GRADING_SCALE,
  type GradeScale
} from "@/lib/gpa-calc";
import type { Assignment, Course, GradingCategory, Json, UserProfile } from "@/lib/types";

export type SimulatorCourse = Course & {
  categories: GradingCategory[];
  assignments: Assignment[];
};

function parseGradeScale(value: Json): GradeScale {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return DEFAULT_GRADING_SCALE;
  }

  return Object.entries(value).reduce<GradeScale>((scale, [letter, cutoff]) => {
    if (typeof cutoff === "number") {
      return { ...scale, [letter]: cutoff };
    }

    return scale;
  }, {});
}

export function ProjectionTable({
  profile,
  courses
}: {
  profile: UserProfile;
  courses: SimulatorCourse[];
}) {
  const [priorGpa, setPriorGpa] = useState(Number(profile.current_cumulative_gpa));
  const [priorCredits, setPriorCredits] = useState(Number(profile.total_credits_earned));
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id ?? "");
  const [draftScores, setDraftScores] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      courses.flatMap((course) =>
        course.assignments.map((assignment) => [
          assignment.id,
          assignment.points_earned?.toString() ?? ""
        ])
      )
    )
  );
  const selectedCourse = courses.find((course) => course.id === selectedCourseId) ?? courses[0];

  const courseResults = useMemo(
    () =>
      courses.map((course) => {
        const assignments = course.assignments.map((assignment) => ({
          id: assignment.id,
          category_id: assignment.category_id,
          points_possible: Number(assignment.points_possible),
          points_earned:
            draftScores[assignment.id] === "" ? null : Number(draftScores[assignment.id])
        }));
        const grade = calculateCourseGrade({
          credit_hours: Number(course.credit_hours),
          categories: course.categories.map((category) => ({
            id: category.id,
            category_name: category.category_name,
            weight_percentage: Number(category.weight_percentage)
          })),
          assignments,
          grading_scale: parseGradeScale(course.grading_scale_json)
        });

        return {
          course,
          grade
        };
      }),
    [courses, draftScores]
  );

  const projectedGpa = calculateProjectedCumulativeGpa({
    priorGpa,
    priorCredits,
    currentCourses: courseResults.map(({ course, grade }) => ({
      credit_hours: Number(course.credit_hours),
      gradePoints: grade.gradePoints
    }))
  });

  return (
    <div className="space-y-6">
      <CumulativeGpaCard projectedGpa={projectedGpa} />
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <GpaInputPanel
          priorGpa={priorGpa}
          priorCredits={priorCredits}
          onPriorGpaChange={setPriorGpa}
          onPriorCreditsChange={setPriorCredits}
        />

        <Card>
          <CardHeader>
            <CardTitle>Current enrolled courses</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead className="text-right">Credits</TableHead>
                  <TableHead className="text-right">Projected</TableHead>
                  <TableHead className="text-right">Points</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courseResults.map(({ course, grade }) => (
                  <TableRow key={course.id}>
                    <TableCell>
                      <button
                        type="button"
                        className="text-left font-medium hover:underline"
                        onClick={() => setSelectedCourseId(course.id)}
                      >
                        {course.course_code}
                      </button>
                    </TableCell>
                    <TableCell className="text-right">{course.credit_hours}</TableCell>
                    <TableCell className="text-right">
                      {grade.percentage}% · {grade.letter}
                    </TableCell>
                    <TableCell className="text-right">{grade.gradePoints.toFixed(1)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {selectedCourse ? (
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <CardTitle>What-if assignment scores</CardTitle>
              <div className="w-full md:w-72">
                <Label className="sr-only">Course</Label>
                <Select value={selectedCourse.id} onValueChange={setSelectedCourseId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.course_code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Assignment</TableHead>
                  <TableHead className="text-right">Possible</TableHead>
                  <TableHead className="w-40 text-right">What-if earned</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedCourse.assignments.map((assignment) => (
                  <TableRow key={assignment.id}>
                    <TableCell className="font-medium">{assignment.title}</TableCell>
                    <TableCell className="text-right">{assignment.points_possible}</TableCell>
                    <TableCell>
                      <Input
                        className="text-right"
                        inputMode="decimal"
                        value={draftScores[assignment.id] ?? ""}
                        placeholder="-"
                        onChange={(event) =>
                          setDraftScores((current) => ({
                            ...current,
                            [assignment.id]: event.target.value
                          }))
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
