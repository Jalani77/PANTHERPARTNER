import Link from "next/link";
import { Check } from "lucide-react";

import { AppShell } from "@/components/shared/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUserProfile } from "@/lib/auth";

const plans = [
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
    features: ["Everything in Free", "PDF syllabus parsing", "GPA simulator", "Unlimited courses", "Email reminders"],
    highlighted: true
  },
  {
    tier: "premium",
    name: "Premium",
    price: "$14",
    description: "Full semester planning power.",
    features: ["Everything in Pro", "Priority parsing", "Advanced projections", "Grade recovery planning", "24/7 priority support"]
  }
] as const;

export default async function PricingPage() {
  const profile = await getCurrentUserProfile();

  return (
    <AppShell profile={profile}>
      <div className="mb-12 max-w-3xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Simple pricing
        </p>
        <h1 className="text-5xl font-bold tracking-tight mb-4">No hidden fees. No surprises.</h1>
        <p className="text-lg text-muted-foreground">
          Start free and upgrade only when you need advanced features. Cancel anytime.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-12">
        {plans.map((plan) => (
          <Card 
            key={plan.tier} 
            className={`relative flex flex-col ${
              plan.highlighted 
                ? "border-primary shadow-lg ring-1 ring-primary/20" 
                : "border-border"
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Most popular
                </span>
              </div>
            )}
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                <span className="pb-1 text-sm text-muted-foreground">/month</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col">
              <ul className="space-y-3 mb-6 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="w-full">
                <Link href="/dashboard">
                  {plan.tier === "free" ? "Start free" : "Get started"}
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold mb-6">Frequently asked questions</h2>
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
