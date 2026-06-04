import Link from "next/link";
import { Check } from "lucide-react";

import { AppShell } from "@/components/shared/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getCurrentUserProfile } from "@/lib/auth";

type Plan = {
  tier: "free" | "pro" | "premium";
  name: string;
  price: string;
  description: string;
  features: readonly string[];
  highlighted?: boolean;
};

const plans: readonly Plan[] = [
  {
    tier: "free",
    name: "Free",
    price: "$0",
    description: "Perfect to start organizing.",
    features: ["Manual course tracking", "Deadline timeline", "Course grade view", "Up to 5 courses"]
  },
  {
    tier: "pro",
    name: "Pro",
    price: "$8",
    description: "For active semester management.",
    features: [
      "Everything in Free",
      "PDF syllabus parsing",
      "GPA simulator",
      "Unlimited courses",
      "Email reminders"
    ],
    highlighted: true
  },
  {
    tier: "premium",
    name: "Premium",
    price: "$14",
    description: "Full semester planning power.",
    features: [
      "Everything in Pro",
      "Priority parsing",
      "Advanced projections",
      "Grade recovery planning",
      "24/7 priority support"
    ]
  }
];

export default async function PricingPage() {
  const profile = await getCurrentUserProfile();

  return (
    <AppShell profile={profile}>
      <div className="mb-14 max-w-3xl">
        <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          <span className="h-1 w-1 rounded-full bg-foreground/40" />
          Simple pricing
        </p>
        <h1 className="text-4xl font-semibold tracking-[-0.02em] text-balance md:text-[52px] md:leading-[1.05]">
          No hidden fees.{" "}
          <span className="font-serif italic font-normal">No surprises.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
          Start free and upgrade only when you need the advanced features. Cancel anytime.
        </p>
      </div>

      <div className="mb-16 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.tier}
            className={`relative flex flex-col ${
              plan.highlighted
                ? "border-foreground/30 ring-1 ring-foreground/10 shadow-[0_30px_60px_-24px_rgba(22,21,18,0.18)]"
                : ""
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="rounded-full bg-foreground px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-background">
                  Most popular
                </span>
              </div>
            )}
            <CardContent className="flex flex-1 flex-col p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                {plan.name}
              </p>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-5xl font-semibold tracking-[-0.03em]">{plan.price}</span>
                <span className="text-sm text-muted-foreground">/month</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>
              <ul className="mt-7 mb-7 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-foreground" strokeWidth={2.5} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="w-full" variant={plan.highlighted ? "default" : "outline"}>
                <Link href="/dashboard">
                  {plan.tier === "free" ? "Start free" : "Get started"}
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="max-w-2xl">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          FAQ
        </p>
        <h2 className="mb-8 text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
          Frequently asked{" "}
          <span className="font-serif italic font-normal">questions</span>
        </h2>
        <div className="space-y-6">
          {[
            {
              q: "Can I switch plans anytime?",
              a: "Yes, upgrade or downgrade your plan at any time. Changes take effect immediately."
            },
            {
              q: "Do you offer refunds?",
              a: "We offer a 7-day money-back guarantee on all paid plans if you're not satisfied."
            },
            {
              q: "Is my data secure?",
              a: "Absolutely. All data is encrypted and securely stored. We never sell or share your academic information."
            },
            {
              q: "What if I have more questions?",
              a: "Contact us anytime at support@pantherparnter.app. We're here to help."
            }
          ].map((item, index) => (
            <div key={index} className="border-b pb-6 last:border-b-0">
              <h3 className="font-semibold mb-2">{item.q}</h3>
              <p className="text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
