import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const next = requestUrl.searchParams.get("next");

  if (next?.startsWith("/")) {
    redirect(next);
  }

  return NextResponse.redirect(new URL("/dashboard", requestUrl.origin));
}
