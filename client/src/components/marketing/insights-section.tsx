import Link from "next/link";
import { ArrowRight, ClipboardList, FileText, TrendingUp } from "lucide-react";
import { DashboardPreview } from "@/components/marketing/dashboard-preview";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const benefits = [
  {
    icon: TrendingUp,
    title: "Sales analytics",
    description: "See daily and date-range sales from recorded orders.",
  },
  {
    icon: ClipboardList,
    title: "Order visibility",
    description: "Follow every order from placed to completed.",
  },
  {
    icon: FileText,
    title: "Clear reports",
    description: "Review totals by order type and payment method.",
  },
];

export function InsightsSection() {
  return (
    <section id="insights" aria-labelledby="insights-heading" className="scroll-mt-20 py-20 lg:py-28">
      <Container className="grid items-center gap-16 lg:grid-cols-[minmax(0,42%)_minmax(0,58%)] lg:gap-12">
        <div>
          <Badge>Real-time insights</Badge>

          <h2
            id="insights-heading"
            className="mt-6 text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-ink"
          >
            <span className="block">Get Complete</span>
            <span className="block font-editorial text-[1.04em] font-normal italic tracking-[-0.02em] text-accent">
              Insights
            </span>
            <span className="block">at a Glance.</span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-7 text-text-secondary">
            Track your sales, monitor orders and see how service is going —
            without waiting for the end of the day.
          </p>

          <ul className="mt-8 space-y-5">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <li key={benefit.title} className="flex items-start gap-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface-warm text-accent">
                    <Icon className="size-4.5" strokeWidth={1.6} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[0.95rem] font-medium text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-text-secondary">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <Link
            href="/register"
            className={buttonVariants({ size: "lg", className: "mt-9 px-7" })}
          >
            Get Started
            <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
          </Link>
        </div>

        <DashboardPreview />
      </Container>
    </section>
  );
}
