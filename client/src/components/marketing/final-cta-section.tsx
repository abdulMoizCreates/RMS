import Image from "next/image";
import Link from "next/link";
import { ArrowRight, TrendingUp, UtensilsCrossed, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const assurances = [
  { icon: UtensilsCrossed, label: "Dine-in & takeaway" },
  { icon: Wallet, label: "Cash billing" },
  { icon: TrendingUp, label: "Sales reports" },
];

export function FinalCtaSection() {
  return (
    <section aria-labelledby="cta-heading" className="pb-20 lg:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface-warm">
          <div
            aria-hidden
            className="absolute -right-40 -top-52 hidden size-[38rem] rounded-full border border-accent/25 lg:block"
          />

          <div className="grid lg:grid-cols-[minmax(0,56%)_minmax(0,44%)]">
            <div className="relative z-10 p-8 sm:p-12 lg:py-16 lg:pl-14 lg:pr-10">
              <Badge>Get started</Badge>

              <h2
                id="cta-heading"
                className="mt-6 text-[clamp(2.2rem,4.2vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-ink"
              >
                Start Managing Smarter{" "}
                <span className="font-editorial font-normal italic tracking-[-0.02em] text-accent">
                  Today.
                </span>
              </h2>

              <p className="mt-5 max-w-md text-base leading-7 text-text-secondary">
                Create your restaurant workspace, add your menu and start
                taking dine-in and takeaway orders. Cash billing and daily
                sales reports are built in.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/register"
                  className={buttonVariants({
                    size: "lg",
                    className: "w-full px-7 sm:w-auto",
                  })}
                >
                  Get Started
                  <ArrowRight
                    className="size-4"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </Link>
                <Link
                  href="/#features"
                  className={cn(
                    buttonVariants({ size: "lg", variant: "secondary" }),
                    "w-full bg-transparent px-7 sm:w-auto",
                  )}
                >
                  Explore Features
                </Link>
              </div>

              <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                {assurances.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.label}
                      className={cn(
                        "flex items-center gap-2 text-sm text-ink/75",
                        index > 0 && "sm:border-l sm:border-border sm:pl-5",
                        index < assurances.length - 1 && "sm:pr-5",
                      )}
                    >
                      <Icon
                        className="size-4.5 shrink-0 text-accent"
                        strokeWidth={1.6}
                        aria-hidden
                      />
                      {item.label}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="relative min-h-64 lg:min-h-0">
              <Image
                src="/images/cta-dish.jpg"
                alt="A plated dish with seared scallop, asparagus and tomatoes on a linen-covered table"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-r from-surface-warm via-transparent to-transparent lg:from-surface-warm/60"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
