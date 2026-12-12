"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Armchair,
  BarChart3,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  ReceiptText,
  Search,
  Settings,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { endSessionAction } from "@/app/app/actions";
import { Logo } from "@/components/ui/logo";
import type { AppSession } from "@/lib/app/demo";
import { cn } from "@/lib/utils";

const navGroups = [
  {
    label: "Workspace",
    items: [
      { href: "/app/dashboard", label: "Overview", icon: LayoutDashboard },
      { href: "/app/orders", label: "Orders", icon: ReceiptText },
      { href: "/app/menu", label: "Menu", icon: UtensilsCrossed },
      { href: "/app/tables", label: "Tables", icon: Armchair },
    ],
  },
  {
    label: "Management",
    items: [
      { href: "/app/staff", label: "Staff", icon: Users },
      { href: "/app/reports", label: "Reports", icon: BarChart3 },
      { href: "/app/settings", label: "Settings", icon: Settings },
    ],
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Application" className="mt-6 space-y-6">
      {navGroups.map((group) => (
        <div key={group.label}>
          <p className="px-3 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-surface-white/45">
            {group.label}
          </p>
          <ul className="mt-2 space-y-1">
            {group.items.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors",
                      active
                        ? "bg-accent font-medium text-surface-white"
                        : "text-surface-white/75 hover:bg-surface-white/10 hover:text-surface-white",
                    )}
                  >
                    <Icon className="size-4.5" strokeWidth={1.7} aria-hidden />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function UserCard({ session }: { session: AppSession }) {
  return (
    <div className="rounded-lg border border-surface-white/10 bg-surface-white/5 p-3">
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-surface-white">
          {initials(session.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-surface-white">
            {session.name}
          </p>
          <p className="truncate text-xs text-surface-white/55">
            {session.role}
          </p>
        </div>
      </div>
      <form action={endSessionAction} className="mt-3">
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-md border border-surface-white/15 px-3 py-2 text-xs font-medium text-surface-white/80 transition-colors hover:bg-surface-white/10 hover:text-surface-white"
        >
          <LogOut className="size-3.5" strokeWidth={1.7} aria-hidden />
          {session.kind === "demo" ? "Exit demo" : "Sign out"}
        </button>
      </form>
    </div>
  );
}

export function AppShell({
  session,
  children,
}: Readonly<{ session: AppSession; children: ReactNode }>) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  function search(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(
      trimmed ? `/app/orders?q=${encodeURIComponent(trimmed)}` : "/app/orders",
    );
  }

  return (
    <div className="min-h-svh bg-canvas">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-ink px-4 py-5 lg:flex">
        <Link href="/app/dashboard" aria-label="RMS dashboard">
          <Logo tone="light" />
        </Link>
        <p className="mt-2 pl-[3.75rem] text-[0.7rem] text-surface-white/50">
          {session.restaurantName}
        </p>
        <NavLinks />
        <div className="mt-auto pt-6">
          <UserCard session={session} />
        </div>
      </aside>

      {open ? (
        <div
          id="app-mobile-nav"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Application navigation"
        >
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-ink/50"
            onClick={() => {
              setOpen(false);
              toggleRef.current?.focus();
            }}
          />
          <div className="relative flex h-full w-72 max-w-[85vw] flex-col bg-ink px-4 py-5">
            <div className="flex items-start justify-between gap-3">
              <Link
                href="/app/dashboard"
                aria-label="RMS dashboard"
                onClick={() => setOpen(false)}
              >
                <Logo tone="light" />
              </Link>
              <button
                type="button"
                autoFocus
                onClick={() => {
                  setOpen(false);
                  toggleRef.current?.focus();
                }}
                aria-label="Close navigation"
                className="flex size-9 items-center justify-center rounded-md text-surface-white/70 hover:bg-surface-white/10 hover:text-surface-white"
              >
                <X className="size-5" strokeWidth={1.75} aria-hidden />
              </button>
            </div>
            <p className="mt-2 pl-[3.75rem] text-[0.7rem] text-surface-white/50">
              {session.restaurantName}
            </p>
            <NavLinks onNavigate={() => setOpen(false)} />
            <div className="mt-auto pt-6">
              <UserCard session={session} />
            </div>
          </div>
        </div>
      ) : null}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-border bg-canvas">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-8">
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="app-mobile-nav"
              aria-label="Open navigation"
              className="flex size-10 shrink-0 items-center justify-center rounded-md text-ink hover:bg-surface-warm lg:hidden"
            >
              <Menu className="size-5" strokeWidth={1.75} aria-hidden />
            </button>

            <Link
              href="/app/dashboard"
              aria-label="RMS dashboard"
              className="lg:hidden"
            >
              <Logo />
            </Link>

            <form
              role="search"
              onSubmit={search}
              className="ml-auto hidden w-full max-w-sm lg:block"
            >
              <label htmlFor="app-search" className="sr-only">
                Search orders
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary"
                  strokeWidth={1.7}
                  aria-hidden
                />
                <input
                  id="app-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search orders or customers…"
                  className="h-10 w-full rounded-md border border-border bg-surface-white pl-9 pr-3 text-sm text-ink placeholder:text-text-secondary/80 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>
            </form>

            <div className="ml-auto flex items-center gap-3 lg:ml-4">
              <span className="hidden rounded-full border border-border bg-surface-warm px-3 py-1 text-[0.7rem] font-medium text-text-secondary sm:inline-flex">
                Demo data
              </span>

              <details className="group relative">
                <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md px-1.5 py-1.5 hover:bg-surface-warm [&::-webkit-details-marker]:hidden">
                  <span className="flex size-9 items-center justify-center rounded-full bg-accent text-xs font-semibold text-surface-white">
                    {initials(session.name)}
                  </span>
                  <span className="hidden text-left sm:block">
                    <span className="block text-sm font-medium leading-tight text-ink">
                      {session.name}
                    </span>
                    <span className="block text-xs leading-tight text-text-secondary">
                      {session.role}
                    </span>
                  </span>
                  <ChevronDown
                    className="size-4 text-text-secondary"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </summary>
                <div className="absolute right-0 top-full z-40 mt-2 w-56 rounded-lg border border-border bg-surface-white p-3 shadow-[0_18px_40px_-28px_rgba(41,39,36,0.5)]">
                  <p className="truncate text-sm font-medium text-ink">
                    {session.name}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-text-secondary">
                    {session.email}
                  </p>
                  <p className="mt-2 rounded-md bg-surface-warm px-2 py-1.5 text-[0.7rem] leading-5 text-text-secondary">
                    {session.kind === "demo"
                      ? "Temporary demo session. No account or membership is created."
                      : "Preview access. Workspace membership and roles are not configured yet."}
                  </p>
                  <form action={endSessionAction} className="mt-2">
                    <button
                      type="submit"
                      className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-ink hover:bg-surface-warm"
                    >
                      <LogOut className="size-4" strokeWidth={1.7} aria-hidden />
                      {session.kind === "demo" ? "Exit demo" : "Sign out"}
                    </button>
                  </form>
                </div>
              </details>
            </div>
          </div>

          <div className="border-t border-border bg-surface-warm px-4 py-2 sm:px-8">
            <p className="text-[0.7rem] leading-5 text-text-secondary">
              Preview workspace with sample data. Sign-in, memberships and
              role permissions are still being wired.
            </p>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-8 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
