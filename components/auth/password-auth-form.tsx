"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { createClient } from "@/lib/supabase/client";

type AuthMode = "sign-in" | "sign-up";

export function PasswordAuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const supabase = createClient();
      const email = String(formData.get("email") ?? "");
      const password = String(formData.get("password") ?? "");
      const fullName = String(formData.get("full_name") ?? "");

      setMessage(null);

      const result =
        mode === "sign-in"
          ? await supabase.auth.signInWithPassword({ email, password })
          : await supabase.auth.signUp({
              email,
              password,
              options: {
                data: {
                  full_name: fullName
                },
                emailRedirectTo: `${window.location.origin}/auth/callback`
              }
            });

      if (result.error) {
        setMessage(result.error.message);
        return;
      }

      if (mode === "sign-up" && !result.data.session) {
        setMessage("Check your email to confirm your account.");
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    });
  }

  return (
    <Tabs value={mode} onValueChange={(value) => setMode(value as AuthMode)}>
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="sign-in">Log in</TabsTrigger>
        <TabsTrigger value="sign-up">Sign up</TabsTrigger>
      </TabsList>
      <TabsContent value="sign-in">
        <form action={handleSubmit} className="space-y-4">
          <AuthFields mode="sign-in" />
          {message ? <p className="text-sm text-destructive">{message}</p> : null}
          <Button className="w-full" disabled={isPending}>
            {isPending ? "Signing in..." : "Log in"}
          </Button>
        </form>
      </TabsContent>
      <TabsContent value="sign-up">
        <form action={handleSubmit} className="space-y-4">
          <AuthFields mode="sign-up" />
          {message ? <p className="text-sm text-destructive">{message}</p> : null}
          <Button className="w-full" disabled={isPending}>
            {isPending ? "Creating account..." : "Create account"}
          </Button>
        </form>
      </TabsContent>
    </Tabs>
  );
}

function AuthFields({ mode }: { mode: AuthMode }) {
  return (
    <>
      {mode === "sign-up" ? (
        <div className="space-y-2">
          <Label htmlFor="full_name">Full name</Label>
          <Input id="full_name" name="full_name" autoComplete="name" placeholder="Maya Johnson" />
        </div>
      ) : null}
      <div className="space-y-2">
        <Label htmlFor={`${mode}-email`}>Email</Label>
        <Input
          id={`${mode}-email`}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@school.edu"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${mode}-password`}>Password</Label>
        <Input
          id={`${mode}-password`}
          name="password"
          type="password"
          autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
          minLength={8}
          required
        />
      </div>
    </>
  );
}
