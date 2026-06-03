import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import type { SubscriptionTier, UserProfile } from "@/lib/types";

export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
    error
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return user;
}

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/auth");
  }

  return user;
}

export async function getCurrentUserProfile(): Promise<UserProfile | null> {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase.from("users").select("*").eq("id", user.id).single();

  if (error) {
    return null;
  }

  return data;
}

export async function requireSubscription(minimumTier: Exclude<SubscriptionTier, "free">) {
  const profile = await getCurrentUserProfile();

  if (!profile) {
    redirect("/auth");
  }

  const allowed =
    minimumTier === "pro"
      ? profile.subscription_tier === "pro" || profile.subscription_tier === "premium"
      : profile.subscription_tier === "premium";

  if (!allowed) {
    redirect("/pricing");
  }

  return profile;
}
