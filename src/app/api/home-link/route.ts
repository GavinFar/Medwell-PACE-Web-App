import { NextResponse } from "next/server";
import { homeFor } from "@/lib/auth/redirect";
import { getCurrentUser } from "@/lib/auth/session";

// The front page (public/landing.html) is a static file, so it can't tell who is signed in.
// Its script asks here which page to link to instead of showing "Log in" and "Sign up":
// "/dashboard" or "/account" when signed in, null when not. Nothing else about the person is sent.
export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json(
    { home: user ? homeFor(user.role) : null },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
