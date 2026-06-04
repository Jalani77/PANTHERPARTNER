import type { SubscriptionTier } from "@/lib/types";

export function getPriceIdForTier(tier: Exclude<SubscriptionTier, "free">) {
  const priceId =
    tier === "pro"
      ? process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID
      : process.env.NEXT_PUBLIC_STRIPE_PREMIUM_PRICE_ID;

  if (!priceId) {
    throw new Error(`Missing Stripe price id for ${tier}`);
  }

  return priceId;
}

export function getTierForPriceId(priceId: string | null | undefined): SubscriptionTier {
  if (!priceId) {
    return "free";
  }

  if (priceId === process.env.NEXT_PUBLIC_STRIPE_PREMIUM_PRICE_ID) {
    return "premium";
  }

  if (priceId === process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID) {
    return "pro";
  }

  return "free";
}
