import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  labelAction?: ReactNode;
};

export function FormField({
  id,
  label,
  hint,
  error,
  labelAction,
  className,
  ...props
}: FormFieldProps) {
  const showHint = Boolean(hint) && !error;
  const hintId = showHint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="block text-sm font-medium text-ink">
          {label}
        </label>
        {labelAction}
      </div>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "mt-2 h-11 w-full rounded-md border border-border bg-surface-white px-3.5 text-sm text-ink transition-colors placeholder:text-text-secondary/70",
          "focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20",
          error &&
            "border-danger/60 focus:border-danger focus:ring-danger/15",
          className,
        )}
        {...props}
      />
      {showHint ? (
        <p id={hintId} className="mt-1.5 text-xs leading-5 text-text-secondary">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="mt-1.5 text-xs leading-5 text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
