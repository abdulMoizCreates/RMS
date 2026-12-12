import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: Readonly<{ children: ReactNode; className?: string }>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-surface-white/70 px-4 py-1.5 text-sm text-ink/80",
        className,
      )}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
      {children}
    </span>
  );
}
