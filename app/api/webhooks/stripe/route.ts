import { NextResponse } from "next/server";
import Stripe from "stripe";

import { getTierForPriceId } from "@/lib/stripe/prices";
import { getStripe } from "@/lib/stripe/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { SubscriptionTier } from "@/lib/types";

export const runtime = "nodejs";

function getCustomerId(customer: string | Stripe.Customer | Stripe.DeletedCustomer | null) {
  if (typeof customer === "string") {
    return customer;
  }

  return customer?.id ?? null;
}

async function updateUserSubscription(params: {
  stripeCustomerId: string | null;
  userId: string | null;
  tier: SubscriptionTier;
}) {
  const supabase = createAdminClient();

  if (params.userId) {
    const { error } = await supabase
      .from("users")
      .update({
        subscription_tier: params.tier,
        stripe_customer_id: params.stripeCustomerId
      })
      .eq("id", params.userId);

    if (error) {
      throw new Error(error.message);
    }

    return;
  }

  if (params.stripeCustomerId) {
    const { error } = await supabase
      .from("users")
      .update({ subscription_tier: params.tier })
      .eq("stripe_customer_id", params.stripeCustomerId);

    if (error) {
      throw new Error(error.message);
    }
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const customerId = getCustomerId(session.customer);
  const tier = (session.metadata?.subscription_tier as SubscriptionTier | undefined) ?? "pro";
  const userId = session.metadata?.user_id ?? null;

  await updateUserSubscription({
    stripeCustomerId: customerId,
    userId,
    tier
  });
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  const customerId = getCustomerId(subscription.customer);
  const userId = subscription.metadata.user_id ?? null;
  const priceId = subscription.items.data[0]?.price.id;
  const isActive = ["active", "trialing"].includes(subscription.status);

  await updateUserSubscription({
    stripeCustomerId: customerId,
    userId,
    tier: isActive ? getTierForPriceId(priceId) : "free"
  });
}

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Webhook signature configuration missing." }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = getStripe().webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid webhook signature.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  try {
    if (event.type === "checkout.session.completed") {
      await handleCheckoutCompleted(event.data.object);
    }

    if (
      event.type === "customer.subscription.updated" ||
      event.type === "customer.subscription.deleted"
    ) {
      await handleSubscriptionUpdated(event.data.object);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Webhook processing failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
