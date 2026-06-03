"use server";

import { revalidatePath } from "next/cache";

import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export type CreateTermState = {
  message: string;
  success: boolean;
};

export async function createTerm(_: CreateTermState, formData: FormData): Promise<CreateTermState> {
  const user = await requireUser();
  const supabase = await createClient();

  const termName = String(formData.get("term_name") ?? "").trim();
  const startDate = String(formData.get("start_date") ?? "").trim();
  const endDate = String(formData.get("end_date") ?? "").trim();

  if (!termName || !startDate || !endDate) {
    return { success: false, message: "Term name, start date, and end date are required." };
  }

  const { error } = await supabase.from("terms").insert({
    user_id: user.id,
    term_name: termName,
    start_date: startDate,
    end_date: endDate
  });

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/dashboard");
  return { success: true, message: "Term created." };
}
