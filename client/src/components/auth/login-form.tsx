"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { loginAction } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { initialAuthState, type AuthState } from "@/lib/auth/types";

export function LoginForm({ initialError }: { initialError?: string }) {
  const [state, formAction, pending] = useActionState(
    loginAction,
    initialError
      ? ({ status: "error", message: initialError } satisfies AuthState)
      : initialAuthState,
  );
  const [values, setValues] = useState({ email: "", password: "" });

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
          value={values.email}
          onChange={(event) =>
            setValues((current) => ({ ...current, email: event.target.value }))
          }
          error={state.fieldErrors?.email}
        />

        <FormField
          id="password"
          name="password"
          type="password"
          label="Password"
          autoComplete="current-password"
          required
          value={values.password}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              password: event.target.value,
            }))
          }
          error={state.fieldErrors?.password}
          labelAction={
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-accent underline-offset-4 hover:underline"
            >
              Forgot password?
            </Link>
          }
        />

        {state.status === "error" && state.message ? (
          <p
            role="alert"
            className="rounded-md border border-danger/25 bg-danger/5 px-3.5 py-3 text-sm leading-6 text-danger"
          >
            {state.message}
          </p>
        ) : null}

        {state.status === "notice" && state.message ? (
          <p
            role="status"
            className="rounded-md border border-success/25 bg-success/5 px-3.5 py-3 text-sm leading-6 text-success"
          >
            {state.message}
          </p>
        ) : null}

        <Button type="submit" size="lg" className="w-full" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-text-secondary">
        New to RMS?{" "}
        <Link
          href="/register"
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </>
  );
}
