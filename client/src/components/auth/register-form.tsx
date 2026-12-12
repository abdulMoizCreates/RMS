"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { registerAction } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { initialAuthState } from "@/lib/auth/types";

const initialValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(
    registerAction,
    initialAuthState,
  );
  const [values, setValues] = useState(initialValues);

  function update<K extends keyof typeof initialValues>(
    key: K,
    value: string,
  ) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  return (
    <>
      <form action={formAction} className="mt-8 space-y-5" noValidate>
        <FormField
          id="fullName"
          name="fullName"
          type="text"
          label="Full name"
          autoComplete="name"
          placeholder="Ayesha Khan"
          required
          value={values.fullName}
          onChange={(event) => update("fullName", event.target.value)}
          error={state.fieldErrors?.fullName}
        />

        <FormField
          id="email"
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          placeholder="you@restaurant.com"
          required
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
          error={state.fieldErrors?.email}
        />

        <FormField
          id="password"
          name="password"
          type="password"
          label="Password"
          hint="Use at least 8 characters."
          autoComplete="new-password"
          required
          value={values.password}
          onChange={(event) => update("password", event.target.value)}
          error={state.fieldErrors?.password}
        />

        <FormField
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          label="Confirm password"
          autoComplete="new-password"
          required
          value={values.confirmPassword}
          onChange={(event) => update("confirmPassword", event.target.value)}
          error={state.fieldErrors?.confirmPassword}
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
          {pending ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-text-secondary">
        Already have an account?{" "}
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
