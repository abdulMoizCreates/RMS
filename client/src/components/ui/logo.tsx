import { cn } from "@/lib/utils";

function ClocheMark({ className }: Readonly<{ className?: string }>) {
  return (
    <svg
      viewBox="0 0 62 46"
      fill="none"
      aria-hidden
      className={cn("h-9 w-12", className)}
    >
      <path
        d="M11 38h40M13.5 38c0-9.7 7.8-17.5 17.5-17.5S48.5 28.3 48.5 38"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M31 20.5v-3.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="31" cy="15.6" r="2.1" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6.5 41.5h49"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({
  className,
  tone = "dark",
}: Readonly<{ className?: string; tone?: "dark" | "light" }>) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <ClocheMark className="text-accent" />
      <span
        className={cn(
          "text-xl font-semibold tracking-[-0.03em]",
          tone === "light" ? "text-surface-white" : "text-ink",
        )}
      >
        RMS
      </span>
    </span>
  );
}
