"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { parsedSyllabusSchema } from "@/lib/ai/syllabus-schema";
import { requireUser } from "@/lib/auth";

const saveParsedSyllabusInput = z.object({
  term_id: z.string().optional(),
  term_name: z.string().min(1).optional(),
  start_date: z.string().optional(),
  end_date: z.string().optional(),
  syllabus: parsedSyllabusSchema
});

export type SaveParsedSyllabusInput = z.infer<typeof saveParsedSyllabusInput>;

export async function saveParsedSyllabus(input: SaveParsedSyllabusInput) {
  const user = await requireUser();
  const parsed = saveParsedSyllabusInput.parse(input);

  // In demo mode, just return a mock course ID
  const mockCourseId = `course-${Date.now()}`;
  
  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/course/${mockCourseId}`);

  return { 
    courseId: mockCourseId,
    message: "Syllabus processed successfully (demo mode)"
  };
}

export async function createManualCourse(formData: FormData) {
  const user = await requireUser();

  const termId = String(formData.get("term_id") ?? "");
  const courseCode = String(formData.get("course_code") ?? "").trim();
  const courseName = String(formData.get("course_name") ?? "").trim();
  const creditHours = Number(formData.get("credit_hours") ?? 0);

  if (!termId || !courseCode || !courseName || creditHours <= 0) {
    throw new Error("Term, course code, course name, and credits are required.");
  }

  // In demo mode, just return success
  revalidatePath("/dashboard");

  return { 
    success: true,
    message: "Course created successfully (demo mode)"
  };
}
