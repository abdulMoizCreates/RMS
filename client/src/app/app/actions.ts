"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  DEMO_COOKIE,
  DEMO_COOKIE_VALUE,
  DEMO_SESSION_MAX_AGE,
} from "@/lib/app/demo";
import {
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

export async function startDemoSessionAction() {
  const cookieStore = await cookies();
  cookieStore.set(DEMO_COOKIE, DEMO_COOKIE_VALUE, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DEMO_SESSION_MAX_AGE,
  });

  redirect("/app/dashboard");
}

export async function endSessionAction() {
  const cookieStore = await cookies();
  cookieStore.delete(DEMO_COOKIE);

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }

  redirect("/login");
}
