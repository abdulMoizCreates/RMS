import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create your account — RMS",
  description: "Create an owner account for your restaurant workspace.",
};

export default function RegisterPage() {
  return (
    <div>
      <h1 className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.045em] text-ink">
        Create your{" "}
        <span className="font-editorial font-normal italic text-accent">
          account.
        </span>
      </h1>
      <p className="mt-3 text-sm leading-6 text-text-secondary">
        Start with your owner account. You&apos;ll add your restaurant next.
      </p>

      <RegisterForm />
    </div>
  );
}
