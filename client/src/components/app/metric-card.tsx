import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  hint,
  icon: Icon,
  className,
}: Readonly<{
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  className?: string;
}>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-surface-white p-5",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-text-secondary">{label}</p>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-surface-warm text-accent">
          <Icon className="size-4" strokeWidth={1.7} aria-hidden />
        </span>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink">
        {value}
      </p>
      {hint ? (
        <p className="mt-1.5 text-xs leading-5 text-text-secondary">{hint}</p>
      ) : null}
    </div>
  );
}
