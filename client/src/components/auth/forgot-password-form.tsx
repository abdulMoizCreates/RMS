"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { requestPasswordResetAction } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { initialAuthState } from "@/lib/auth/types";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(
    requestPasswordResetAction,
    initialAuthState,
  );
  const [email, setEmail] = useState("");

  if (state.status === "notice" && state.message) {
    return (
      <div className="mt-8">
        <div className="rounded-xl border border-border bg-surface-white p-5">
          <h2 className="text-sm font-medium text-ink">Check your inbox</h2>
          <p
            role="status"
            className="mt-2 text-sm leading-6 text-text-secondary"
          >
            {state.message}
          </p>
        </div>
        <Link
          href="/login"
          className={cn(
            buttonVariants({ variant: "secondary", size: "lg" }),
            "mt-6 w-full",
          )}
        >
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <>
      <form action={formAction} className="mt-8 space-y-5" noValidate>
        <FormField
          id="email"
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          placeholder="you@restaurant.com"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={state.fieldErrors?.email}
        />

        {state.status === "error" && state.message ? (
          <p
            role="alert"
            className="rounded-md border border-danger/25 bg-danger/5 px-3.5 py-3 text-sm leading-6 text-danger"
          >
            {state.message}
          </p>
        ) : null}

        <Button type="submit" size="lg" className="w-full" disabled={pending}>
          {pending ? "Sending link…" : "Send reset link"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-text-secondary">
        Remembered your password?{" "}
        <Link
          href="/login"
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </>
  );
}
