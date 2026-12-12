import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type Plan = {
  name: string;
  description: string;
  price: string;
  features: string[];
  emphasized?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    description: "For a small restaurant getting organised.",
    price: "Rs 2,499",
    features: [
      "Sales dashboard",
      "Orders & cash billing",
      "Menu management",
      "Up to 3 staff accounts",
    ],
  },
  {
    name: "Pro",
    description: "For a busy restaurant coordinating service.",
    price: "Rs 4,999",
    emphasized: true,
    features: [
      "Everything in Starter",
      "Kitchen display",
      "Table management",
      "Daily & date-range reports",
      "Up to 10 staff accounts",
    ],
  },
  {
    name: "Enterprise",
    description: "For a larger team that needs more accounts.",
    price: "Rs 7,999",
    features: [
      "Everything in Pro",
      "Staff roles & permissions",
      "Order history & status audit",
      "Restaurant settings & timezone",
      "Up to 25 staff accounts",
    ],
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-20 py-20 lg:py-28"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Badge>Plans &amp; pricing</Badge>

          <h2
            id="pricing-heading"
            className="mt-6 text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.05em] text-ink"
          >
            Plans That Fit Your{" "}
            <span className="font-editorial font-normal italic tracking-[-0.02em] text-accent">
              Restaurant.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-text-secondary">
            Choose the setup that matches how your restaurant works. The
            features below are part of the RMS MVP; the rates shown are sample
            values for this preview.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
          {plans.map((plan) => (
            <article
              key={plan.name}
              aria-label={`${plan.name} plan`}
              className={cn(
                "flex flex-col rounded-xl border bg-surface-white p-6 lg:p-7",
                plan.emphasized
                  ? "border-accent/60 shadow-[0_24px_60px_-45px_rgba(41,39,36,0.55)] ring-1 ring-accent/15"
                  : "border-border",
              )}
            >
              <div>
                <h3 className="text-xl font-semibold tracking-[-0.03em] text-ink">
                  {plan.name}
                </h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-text-secondary">
                  {plan.description}
                </p>
              </div>

              <p className="mt-5 flex items-baseline gap-1.5">
                <span className="text-[2rem] font-semibold tracking-[-0.045em] text-ink tabular-nums">
                  {plan.price}
                </span>
                <span className="text-sm text-text-secondary">/mo</span>
              </p>

              <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      strokeWidth={2}
                      aria-hidden
                    />
                    <span className="text-sm leading-6 text-ink/85">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/register"
                className={cn(
                  buttonVariants({
                    size: "md",
                    variant: plan.emphasized ? "primary" : "secondary",
                  }),
                  "mt-7 w-full",
                )}
              >
                Get Started
                <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
              </Link>
            </article>
          ))}
        </div>

        <p
          role="note"
          className="mx-auto mt-6 max-w-2xl text-center text-xs leading-5 text-text-secondary"
        >
          Sample rates and account limits are placeholders for this preview.
          Final plans and pricing are pending approval.
        </p>
      </Container>
    </section>
  );
}
