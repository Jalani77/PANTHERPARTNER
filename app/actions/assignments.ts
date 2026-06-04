"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireUser } from "@/lib/auth";
import type { AssignmentStatus } from "@/lib/types";
import { createClient } from "@/lib/supabase/server";

const updateAssignmentGradeInput = z.object({
  assignment_id: z.string().uuid(),
  course_id: z.string().uuid(),
  points_earned: z.number().min(0).nullable()
});

const updateAssignmentStatusInput = z.object({
  assignment_id: z.string().uuid(),
  status: z.enum(["pending", "submitted", "graded"])
});

export async function updateAssignmentGrade(input: z.infer<typeof updateAssignmentGradeInput>) {
  const user = await requireUser();
  const parsed = updateAssignmentGradeInput.parse(input);
  const supabase = await createClient();

  const { error } = await supabase
    .from("assignments")
    .update({
      points_earned: parsed.points_earned,
      status: parsed.points_earned === null ? "pending" : "graded"
    })
    .eq("id", parsed.assignment_id)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/course/${parsed.course_id}`);
  revalidatePath("/dashboard/simulator");
}

export async function updateAssignmentStatus(input: {
  assignment_id: string;
  status: AssignmentStatus;
}) {
  const user = await requireUser();
  const parsed = updateAssignmentStatusInput.parse(input);
  const supabase = await createClient();

  const { error } = await supabase
    .from("assignments")
    .update({ status: parsed.status })
    .eq("id", parsed.assignment_id)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
}
