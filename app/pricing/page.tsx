import Link from "next/link";
import { Check } from "lucide-react";

import { createCheckoutSession } from "@/app/actions/stripe";
import { AppShell } from "@/components/shared/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUserProfile } from "@/lib/auth";

const plans = [
  {
    tier: "free",
    name: "Free",
    price: "$0",
    description: "Start with a clean academic command center.",
    features: ["Manual course tracking", "Deadline list", "Course grade view"]
  },
  {
    tier: "pro",
    name: "Pro",
    price: "$8",
    description: "For students actively managing grades.",
    features: ["PDF syllabus parsing", "GPA recovery simulator", "Unlimited courses"]
  },
  {
    tier: "premium",
    name: "Premium",
    price: "$14",
    description: "For deeper planning across terms.",
    features: ["Everything in Pro", "Priority parsing", "Advanced projections"]
  }
] as const;

export default async function PricingPage() {
  const profile = await getCurrentUserProfile();

  return (
    <AppShell profile={profile}>
      <div className="mb-10 max-w-2xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Pricing
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">Choose the plan for your semester.</h1>
        <p className="mt-3 text-muted-foreground">
          Start free, then unlock parsing and recovery planning when your courses get serious.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.tier} className={plan.tier === "pro" ? "border-foreground" : undefined}>
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-semibold tracking-tight">{plan.price}</span>
                <span className="pb-1 text-sm text-muted-foreground">/month</span>
              </div>
              <p className="text-sm text-muted-foreground">{plan.description}</p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4" />
                    {feature}
                  </li>
                ))}
              </ul>
              {plan.tier === "free" ? (
                <Button asChild className="mt-6 w-full" variant="outline">
                  <Link href="/dashboard">Continue free</Link>
                </Button>
              ) : (
                <form
                  action={async () => {
                    "use server";
                    await createCheckoutSession(plan.tier);
                  }}
                >
                  <Button className="mt-6 w-full">Upgrade to {plan.name}</Button>
                </form>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
