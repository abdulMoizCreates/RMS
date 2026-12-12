import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChefHat,
  Play,
  ReceiptText,
  TrendingUp,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const highlights = [
  { icon: ReceiptText, label: "Orders & billing" },
  { icon: Users, label: "Staff & roles" },
  { icon: TrendingUp, label: "Sales reports" },
];

const kitchenStates = ["Placed", "Preparing", "Ready"];

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden">
      <Container className="grid items-center gap-14 pb-20 pt-14 lg:grid-cols-[minmax(0,47%)_minmax(0,53%)] lg:gap-8 lg:pb-28 lg:pt-20">
        <div className="max-w-[38rem]">
          <Badge>Restaurant Management System</Badge>

          <h1
            id="hero-heading"
            className="mt-7 text-[clamp(3rem,6vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-ink"
          >
            <span className="block">Run Your</span>
            <span className="block font-editorial text-[1.04em] font-normal italic tracking-[-0.03em] text-accent">
              Restaurant
            </span>
            <span className="block">Smarter.</span>
          </h1>

          <p className="mt-7 max-w-[34rem] text-lg leading-8 text-text-secondary">
            Manage orders, track sales and keep your kitchen and tables in
            sync — all in one simple system.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link
              href="/register"
              className={buttonVariants({ size: "lg", className: "px-7" })}
            >
              Get Started
              <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
            </Link>

            <Link
              href="/#features"
              className="group inline-flex items-center gap-3 text-[0.95rem] font-medium text-ink"
            >
              <span className="flex size-11 items-center justify-center rounded-full border border-border bg-surface-white transition-colors group-hover:bg-surface-warm">
                <Play className="size-4 fill-ink" strokeWidth={1.5} aria-hidden />
              </span>
              See how it works
            </Link>
          </div>

          <ul className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className={cn(
                    "flex items-center gap-2.5 text-sm text-ink/80",
                    index > 0 && "sm:border-l sm:border-border sm:pl-7",
                    index < highlights.length - 1 && "sm:pr-7",
                  )}
                >
                  <Icon
                    className="size-5 shrink-0 text-accent"
                    strokeWidth={1.6}
                    aria-hidden
                  />
                  {item.label}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[600px] lg:mr-0">
          <div
            aria-hidden
            className="absolute -right-16 top-0 hidden size-[34rem] rounded-full border border-accent/20 sm:block"
          />
          <div
            aria-hidden
            className="absolute inset-x-6 bottom-0 top-10 rounded-full bg-surface-warm/70"
          />

          <div className="relative aspect-4/5 overflow-hidden rounded-t-[10rem] rounded-b-2xl border border-border bg-surface-warm shadow-[0_24px_60px_-40px_rgba(41,39,36,0.45)] sm:aspect-square">
            <Image
              src="/images/hero-dish.jpg"
              alt="A plated beef fillet with herbs and roasted tomatoes in a warmly lit restaurant"
              fill
              preload
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover object-[60%_center]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink/10 via-transparent to-transparent"
            />
          </div>

          <div
            aria-hidden
            className="absolute -left-2 bottom-8 w-[15.5rem] rounded-xl border border-border bg-surface-white p-4 shadow-[0_18px_40px_-28px_rgba(41,39,36,0.5)] sm:-left-9"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-surface-warm text-accent">
                <ChefHat className="size-4.5" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-sm font-medium text-ink">Kitchen updates</p>
                <p className="text-xs text-text-secondary">No refresh needed</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5">
              {kitchenStates.map((state) => (
                <span
                  key={state}
                  className="rounded-full bg-surface-warm px-2 py-1 text-[0.68rem] font-medium text-ink/70"
                >
                  {state}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
