import { cookies } from "next/headers";
import {
  DEMO_COOKIE,
  DEMO_COOKIE_VALUE,
  type AppSession,
} from "@/lib/app/demo";
import {
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

export const demoSession: AppSession = {
  kind: "demo",
  name: "Ahmed Raza",
  email: "owner@demokitchen.pk",
  role: "Owner",
  restaurantName: "Demo Kitchen",
};

export async function hasDemoCookie() {
  const cookieStore = await cookies();
  return cookieStore.get(DEMO_COOKIE)?.value === DEMO_COOKIE_VALUE;
}

export async function resolveAppSession(): Promise<AppSession | null> {
  if (await hasDemoCookie()) {
    return demoSession;
  }

  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const fullName =
    typeof user.user_metadata?.full_name === "string" &&
    user.user_metadata.full_name.trim()
      ? user.user_metadata.full_name
      : (user.email?.split("@")[0] ?? "Signed-in user");

  return {
    kind: "user",
    name: fullName,
    email: user.email ?? "",
    role: "Preview access",
    restaurantName: "Demo Kitchen",
  };
}
