import { BarChart3, ChefHat, ReceiptText, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";

const reasons = [
  {
    icon: ReceiptText,
    title: "One connected service",
    description:
      "Orders, tables, kitchen tickets and billing live in one system instead of paper slips and chat messages.",
  },
  {
    icon: ChefHat,
    title: "Clear kitchen communication",
    description:
      "Confirmed orders reach the kitchen and move through placed, preparing and ready states.",
  },
  {
    icon: ShieldCheck,
    title: "Access for each role",
    description:
      "Owners, managers and staff get the access they need, and nothing beyond it.",
  },
  {
    icon: BarChart3,
    title: "Sales you can check",
    description:
      "Daily and date-range reports are built from the orders your restaurant actually recorded.",
  },
];

export function WhyRmsSection() {
  return (
    <section
      id="about"
      aria-labelledby="why-heading"
      className="scroll-mt-20 py-20 lg:py-28"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Badge>Why RMS</Badge>

          <h2
            id="why-heading"
            className="mt-6 text-balance text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.05em] text-ink"
          >
            Built Around the Way You{" "}
            <span className="font-editorial font-normal italic tracking-[-0.02em] text-accent">
              Work.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-text-secondary">
            RMS keeps the everyday jobs connected — taking orders, coordinating
            the kitchen, handling tables and reviewing sales — without adding
            new complexity.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div key={reason.title} className="bg-surface-white p-6 lg:p-7">
                <span className="flex size-10 items-center justify-center rounded-lg bg-surface-warm text-accent">
                  <Icon className="size-4.5" strokeWidth={1.6} aria-hidden />
                </span>
                <h3 className="mt-4 text-[0.95rem] font-medium text-ink">
                  {reason.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-text-secondary">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
