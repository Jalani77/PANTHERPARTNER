"use server";

import { redirect } from "next/navigation";

import { getCurrentUserProfile, requireUser } from "@/lib/auth";
import { getPriceIdForTier } from "@/lib/stripe/prices";
import { getSiteUrl, getStripe } from "@/lib/stripe/server";
import { createClient } from "@/lib/supabase/server";
import type { SubscriptionTier } from "@/lib/types";

export async function createCheckoutSession(tier: Exclude<SubscriptionTier, "free">) {
  const user = await requireUser();
  const profile = await getCurrentUserProfile();
  const supabase = await createClient();
  const siteUrl = getSiteUrl();
  const stripe = getStripe();

  let customerId = profile?.stripe_customer_id ?? null;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      metadata: {
        user_id: user.id
      }
    });
    customerId = customer.id;

    const { error } = await supabase
      .from("users")
      .update({ stripe_customer_id: customerId })
      .eq("id", user.id);

    if (error) {
      throw new Error(error.message);
    }
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [
      {
        price: getPriceIdForTier(tier),
        quantity: 1
      }
    ],
    success_url: `${siteUrl}/dashboard?checkout=success`,
    cancel_url: `${siteUrl}/pricing?checkout=cancelled`,
    metadata: {
      user_id: user.id,
      subscription_tier: tier
    },
    subscription_data: {
      metadata: {
        user_id: user.id,
        subscription_tier: tier
      }
    }
  });

  if (!session.url) {
    throw new Error("Stripe did not return a checkout URL.");
  }

  redirect(session.url);
}
