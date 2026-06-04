import Link from "next/link";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";

export default async function AuthPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Welcome to PantherPartner</CardTitle>
          <CardDescription>
            Get started organizing your semester. No sign-up required for the demo.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <Button asChild className="w-full" size="lg">
            <Link href="/dashboard">
              Enter Demo Dashboard
            </Link>
          </Button>
          
          <div className="flex items-center gap-3 text-xs uppercase tracking-wide text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            or
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="rounded-lg bg-secondary/50 p-4 text-sm text-center">
            <p className="text-muted-foreground">
              This is a demo version. You can explore all features without creating an account.
            </p>
          </div>

          <Button asChild variant="outline" className="w-full">
            <Link href="/">
              Back to Home
            </Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
