import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Reset your password — RMS",
  description: "Request a password reset link for your RMS account.",
};

export default function ForgotPasswordPage() {
  return (
    <div>
      <h1 className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.045em] text-ink">
        Forgot your{" "}
        <span className="font-editorial font-normal italic text-accent">
          password?
        </span>
      </h1>
      <p className="mt-3 text-sm leading-6 text-text-secondary">
        Enter the email for your RMS account and we&apos;ll send you a secure
        reset link.
      </p>

      <ForgotPasswordForm />
    </div>
  );
}
