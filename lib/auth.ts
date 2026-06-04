import { redirect } from "next/navigation";
import type { UserProfile } from "@/lib/types";

// Mock user for demo mode - no API keys required
const MOCK_USER = {
  id: "demo-user-123",
  email: "demo@pantherparnter.app",
  user_metadata: {
    full_name: "Demo Student"
  }
};

const MOCK_PROFILE: UserProfile = {
  id: "demo-user-123",
  email: "demo@pantherparnter.app",
  full_name: "Demo Student",
  subscription_tier: "pro",
  stripe_customer_id: null,
  current_cumulative_gpa: 3.45,
  total_credits_earned: 42,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

export async function getCurrentUser() {
  // Return mock user for demo mode
  return MOCK_USER;
}

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/auth");
  }

  return user;
}

export async function getCurrentUserProfile(): Promise<UserProfile | null> {
  // Return mock profile for demo mode
  return MOCK_PROFILE;
}

export async function requireSubscription(minimumTier: Exclude<"free", "pro" | "premium">) {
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
