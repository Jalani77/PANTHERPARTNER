"use client";

import { Globe } from "lucide-react";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export function GoogleAuthButton() {
  async function signInWithGoogle() {
    const supabase = createClient();
    const origin = window.location.origin;

    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${origin}/auth/callback`
      }
    });
  }

  return (
    <Button className="w-full" variant="outline" type="button" onClick={signInWithGoogle}>
      <Globe className="h-4 w-4" />
      Continue with Google
    </Button>
  );
}
