import { redirect } from "next/navigation";

import { GoogleAuthButton } from "@/components/auth/google-auth-button";
import { PasswordAuthForm } from "@/components/auth/password-auth-form";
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
          <CardTitle className="text-2xl">Welcome to Pantherparnter</CardTitle>
          <CardDescription>
            Log in or create an account to turn your syllabi into a semester command center.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <GoogleAuthButton />
          <div className="flex items-center gap-3 text-xs uppercase tracking-wide text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            or
            <div className="h-px flex-1 bg-border" />
          </div>
          <PasswordAuthForm />
        </CardContent>
      </Card>
    </main>
  );
}
