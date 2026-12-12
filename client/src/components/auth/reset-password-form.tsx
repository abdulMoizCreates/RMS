"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { updatePasswordAction } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { initialAuthState } from "@/lib/auth/types";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const initialValues = { newPassword: "", confirmPassword: "" };

export function ResetPasswordForm() {
  const [state, formAction, pending] = useActionState(
    updatePasswordAction,
    initialAuthState,
  );
  const [values, setValues] = useState(initialValues);

  if (state.status === "notice" && state.message) {
    return (
      <div className="mt-8">
        <div className="rounded-xl border border-border bg-surface-white p-5">
          <h2 className="text-sm font-medium text-ink">Password updated</h2>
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
            buttonVariants({ variant: "primary", size: "lg" }),
            "mt-6 w-full",
          )}
        >
          Go to sign in
        </Link>
      </div>
    );
  }

  return (
    <>
      <form action={formAction} className="mt-8 space-y-5" noValidate>
        <FormField
          id="newPassword"
          name="newPassword"
          type="password"
          label="New password"
          hint="Use at least 8 characters."
          autoComplete="new-password"
          required
          value={values.newPassword}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              newPassword: event.target.value,
            }))
          }
          error={state.fieldErrors?.newPassword}
        />

        <FormField
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          label="Confirm new password"
          autoComplete="new-password"
          required
          value={values.confirmPassword}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              confirmPassword: event.target.value,
            }))
          }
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

        <Button type="submit" size="lg" className="w-full" disabled={pending}>
          {pending ? "Updating password…" : "Update password"}
        </Button>
      </form>

      <p className="mt-6 text-sm leading-6 text-text-secondary">
        The link expired?{" "}
        <Link
          href="/forgot-password"
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          Request a new reset email
        </Link>
        .
      </p>
    </>
  );
}
