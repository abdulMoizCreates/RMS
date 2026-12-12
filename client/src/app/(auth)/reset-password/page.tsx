import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Set a new password — RMS",
  description: "Choose a new password for your RMS account.",
};

export default function ResetPasswordPage() {
  return (
    <div>
      <h1 className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.045em] text-ink">
        Set a new{" "}
        <span className="font-editorial font-normal italic text-accent">
          password.
        </span>
      </h1>
      <p className="mt-3 text-sm leading-6 text-text-secondary">
        Choose a new password for your account. You&apos;ll sign in with it
        next.
      </p>

      <ResetPasswordForm />
    </div>
  );
}
