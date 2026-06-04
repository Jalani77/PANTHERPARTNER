"use server";

import { redirect } from "next/navigation";
import type { SubscriptionTier } from "@/lib/types";

export async function createCheckoutSession(tier: Exclude<SubscriptionTier, "free">) {
  // In demo mode, just redirect to dashboard
  redirect("/dashboard?plan=" + tier);
}
