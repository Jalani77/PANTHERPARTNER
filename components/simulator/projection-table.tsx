"use client";

import { useMemo, useState } from "react";

import { CumulativeGpaCard } from "@/components/simulator/cumulative-gpa-card";
import { GpaInputPanel } from "@/components/simulator/gpa-input-panel";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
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
  DEFAULT_GRADING_SCALE
} from "@/lib/gpa-calc";
import type { DemoCourse, DemoProfile } from "@/lib/demo-store";

export function ProjectionTable({
  profile,
  courses
}: {
  profile: DemoProfile;
  courses: DemoCourse[];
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
            draftScores[assignment.id] === "" || draftScores[assignment.id] === undefined
              ? null
              : Number(draftScores[assignment.id])
        }));
        const grade = calculateCourseGrade({
          credit_hours: Number(course.credit_hours),
          categories: course.grading_categories.map((category) => ({
            id: category.id,
            category_name: category.category_name,
            weight_percentage: Number(category.weight_percentage)
          })),
          assignments,
          grading_scale: DEFAULT_GRADING_SCALE
        });

        return { course, grade };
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
          <CardContent className="p-0">
            <div className="border-b bg-muted/30 px-6 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Current term
              </p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">Course projections</h3>
            </div>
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
                        <span className="font-mono text-xs uppercase text-muted-foreground">
                          {course.course_code}
                        </span>
                      </button>
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {course.credit_hours}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {grade.percentage}% · {grade.letter}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {grade.gradePoints.toFixed(1)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {selectedCourse ? (
        <Card>
          <CardContent className="p-0">
            <div className="flex flex-col gap-3 border-b bg-muted/30 px-6 py-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Scenarios
                </p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight">
                  What-if assignment scores
                </h3>
              </div>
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
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Assignment</TableHead>
                  <TableHead className="text-right">Possible</TableHead>
                  <TableHead className="w-40 text-right">What-if earned</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedCourse.assignments.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="py-10 text-center text-sm text-muted-foreground">
                      No assignments in this course yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  selectedCourse.assignments.map((assignment) => (
                    <TableRow key={assignment.id}>
                      <TableCell className="font-medium">{assignment.title}</TableCell>
                      <TableCell className="text-right font-mono text-sm">
                        {assignment.points_possible}
                      </TableCell>
                      <TableCell>
                        <Input
                          className="text-right font-mono"
                          inputMode="decimal"
                          value={draftScores[assignment.id] ?? ""}
                          placeholder="—"
                          onChange={(event) =>
                            setDraftScores((current) => ({
                              ...current,
                              [assignment.id]: event.target.value
                            }))
                          }
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
