import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in — RMS",
  description: "Sign in to your RMS restaurant workspace.",
};

export default function LoginPage() {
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

      <LoginForm />
    </div>
  );
}
