"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

const updateGpaBaselineInput = z.object({
  current_cumulative_gpa: z.number().min(0).max(4),
  total_credits_earned: z.number().min(0)
});

export async function updateGpaBaseline(input: z.infer<typeof updateGpaBaselineInput>) {
  const user = await requireUser();
  const parsed = updateGpaBaselineInput.parse(input);
  const supabase = await createClient();

  const { error } = await supabase
    .from("users")
    .update({
      current_cumulative_gpa: parsed.current_cumulative_gpa,
      total_credits_earned: parsed.total_credits_earned
    })
    .eq("id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard/simulator");
}
