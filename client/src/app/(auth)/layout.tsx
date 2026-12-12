import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export default function AuthLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(0,52%)_minmax(0,48%)]">
      <div className="flex min-h-svh flex-col px-5 py-6 sm:px-8 lg:px-12">
        <header>
          <Link href="/" aria-label="RMS home" className="inline-block">
            <Logo />
          </Link>
        </header>

        <main className="flex flex-1 items-center py-10">
          <div className="mx-auto w-full max-w-sm">{children}</div>
        </main>

        <footer className="flex items-center justify-between text-xs text-text-secondary">
          <p>© 2026 RMS</p>
          <Link href="/" className="transition-colors hover:text-ink">
            Back to home
          </Link>
        </footer>
      </div>

      <aside className="relative hidden lg:block">
        <Image
          src="/images/restaurant-interior.jpg"
          alt="A contemporary restaurant dining room with warm timber, pendant lights and set tables"
          fill
          preload
          sizes="48vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/10"
        />
        <div className="relative flex h-full flex-col justify-end p-12 xl:p-16">
          <p className="max-w-md font-editorial text-[2.1rem] italic leading-[1.15] text-surface-white">
            Calmer service starts with one clear view of the day.
          </p>
          <p className="mt-4 max-w-xs text-sm leading-6 text-surface-white/75">
            Orders, kitchen tickets, tables and sales in one place.
          </p>
        </div>
      </aside>
    </div>
  );
}
