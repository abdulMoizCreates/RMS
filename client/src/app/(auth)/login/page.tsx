import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in — RMS",
  description: "Sign in to your RMS restaurant workspace.",
};

// Auth pages render per request so proxy redirects and error notices stay current.
export const instant = false;

const authErrorMessages: Record<string, string> = {
  link_invalid:
    "That email link is invalid or has expired. Request a new reset email and try again.",
  not_configured:
    "Authentication is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local to enable it.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ authError?: string }>;
}) {
  const { authError } = await searchParams;
  const error = authError ? authErrorMessages[authError] : undefined;

  return (
    <div>
      <h1 className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.045em] text-ink">
        Welcome{" "}
        <span className="font-editorial font-normal italic text-accent">
          back.
        </span>
      </h1>
      <p className="mt-3 text-sm leading-6 text-text-secondary">
        Sign in to manage today&apos;s orders, kitchen and tables.
      </p>

      <LoginForm initialError={error} />
    </div>
  );
}
