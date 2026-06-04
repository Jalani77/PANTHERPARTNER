"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { parsedSyllabusSchema, type ParsedSyllabusObject } from "@/lib/ai/syllabus-schema";
import { requireUser } from "@/lib/auth";
import type { Database } from "@/lib/database.types";
import { DEFAULT_GRADING_SCALE } from "@/lib/gpa-calc";
import { createClient } from "@/lib/supabase/server";

const saveParsedSyllabusInput = z.object({
  term_id: z.string().uuid().optional(),
  term_name: z.string().min(1).optional(),
  start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  syllabus: parsedSyllabusSchema
});

export type SaveParsedSyllabusInput = z.infer<typeof saveParsedSyllabusInput>;

function titleCaseFallback(value: string) {
  return value
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

async function ensureTermId(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
  input: SaveParsedSyllabusInput
) {
  if (input.term_id) {
    return input.term_id;
  }

  const now = new Date();
  const defaultEnd = new Date(now);
  defaultEnd.setMonth(defaultEnd.getMonth() + 4);

  const { data, error } = await supabase
    .from("terms")
    .insert({
      user_id: userId,
      term_name: input.term_name ?? "Imported Term",
      start_date: input.start_date ?? now.toISOString().slice(0, 10),
      end_date: input.end_date ?? defaultEnd.toISOString().slice(0, 10)
    })
    .select("id")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data.id;
}

export async function saveParsedSyllabus(input: SaveParsedSyllabusInput) {
  const user = await requireUser();
  const parsed = saveParsedSyllabusInput.parse(input);
  const supabase = await createClient();
  const termId = await ensureTermId(supabase, user.id, parsed);

  const { data: course, error: courseError } = await supabase
    .from("courses")
    .insert({
      user_id: user.id,
      term_id: termId,
      course_code: parsed.syllabus.course_code,
      course_name: parsed.syllabus.course_name,
      credit_hours: parsed.syllabus.credit_hours,
      grading_scale_json: DEFAULT_GRADING_SCALE
    })
    .select("id")
    .single();

  if (courseError) {
    throw new Error(courseError.message);
  }

  const categoriesToInsert: Database["public"]["Tables"]["grading_categories"]["Insert"][] =
    parsed.syllabus.grading_categories.map((category) => ({
      course_id: course.id,
      category_name: category.category_name,
      weight_percentage: category.weight_percentage
    }));

  const { data: categories, error: categoriesError } = await supabase
    .from("grading_categories")
    .insert(categoriesToInsert)
    .select("id, category_name");

  if (categoriesError) {
    throw new Error(categoriesError.message);
  }

  const categoryByName = new Map(categories.map((category) => [category.category_name, category.id]));
  const fallbackCategoryId = categories[0]?.id;

  if (parsed.syllabus.assignments.length > 0 && fallbackCategoryId) {
    const assignmentsToInsert: Database["public"]["Tables"]["assignments"]["Insert"][] =
      parsed.syllabus.assignments.map((assignment) => ({
        user_id: user.id,
        course_id: course.id,
        category_id: categoryByName.get(assignment.category_name) ?? fallbackCategoryId,
        title: assignment.title || titleCaseFallback(assignment.category_name),
        due_date: assignment.due_date,
        points_possible: assignment.points_possible,
        status: "pending"
      }));

    const { error: assignmentsError } = await supabase
      .from("assignments")
      .insert(assignmentsToInsert);

    if (assignmentsError) {
      throw new Error(assignmentsError.message);
    }
  }

  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/course/${course.id}`);

  return { courseId: course.id };
}

export async function createManualCourse(formData: FormData) {
  const user = await requireUser();
  const supabase = await createClient();

  const termId = String(formData.get("term_id") ?? "");
  const courseCode = String(formData.get("course_code") ?? "").trim();
  const courseName = String(formData.get("course_name") ?? "").trim();
  const creditHours = Number(formData.get("credit_hours") ?? 0);

  if (!termId || !courseCode || !courseName || creditHours <= 0) {
    throw new Error("Term, course code, course name, and credits are required.");
  }

  const { error } = await supabase.from("courses").insert({
    user_id: user.id,
    term_id: termId,
    course_code: courseCode,
    course_name: courseName,
    credit_hours: creditHours,
    grading_scale_json: DEFAULT_GRADING_SCALE
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}

export type ParsedSyllabusPreview = ParsedSyllabusObject;
