import Image from "next/image";
import Link from "next/link";
import {
  Armchair,
  ArrowRight,
  ChefHat,
  ReceiptText,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: ReceiptText,
    title: "Order & billing",
    description:
      "Create dine-in and takeaway orders, with totals calculated on the server.",
  },
  {
    icon: ChefHat,
    title: "Kitchen display",
    description:
      "Send confirmed orders to the kitchen and track preparation as staff update it.",
  },
  {
    icon: Armchair,
    title: "Table management",
    description:
      "See which tables are free or occupied and assign dine-in orders without double-booking.",
  },
  {
    icon: TrendingUp,
    title: "Sales reports",
    description:
      "Review daily and date-range sales from the orders your restaurant has recorded.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-heading" className="scroll-mt-20 py-20 lg:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-[540px] pb-10">
          <div
            aria-hidden
            className="absolute bottom-0 left-[18%] right-0 top-20 rounded-xl border border-accent/35"
          />

          <div className="relative aspect-4/5 w-[86%] overflow-hidden rounded-xl border border-border bg-surface-warm">
            <Image
              src="/images/restaurant-interior.jpg"
              alt="A contemporary restaurant dining room with warm timber, pendant lights and set tables"
              fill
              sizes="(min-width: 1024px) 26vw, 80vw"
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-0 right-0 aspect-2/3 w-[46%] overflow-hidden rounded-xl border-4 border-canvas shadow-[0_20px_45px_-30px_rgba(41,39,36,0.55)]">
            <Image
              src="/images/plated-dish.jpg"
              alt="A plated dish being finished with fresh herbs"
              fill
              sizes="(min-width: 1024px) 14vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <Badge>Powerful features</Badge>

          <h2
            id="features-heading"
            className="mt-6 text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-ink"
          >
            Everything You Need to Run a Modern{" "}
            <span className="font-editorial font-normal italic tracking-[-0.02em] text-accent">
              Restaurant.
            </span>
          </h2>

          <p className="mt-5 max-w-lg text-base leading-7 text-text-secondary">
            From taking orders to coordinating the kitchen, RMS brings the
            day-to-day work of your restaurant into one understandable system.
          </p>

          <ul className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <li
                  key={feature.title}
                  className={cn(
                    index % 2 === 1 &&
                      "sm:border-l sm:border-border sm:pl-8",
                  )}
                >
                  <span className="flex size-11 items-center justify-center rounded-lg bg-surface-warm text-accent">
                    <Icon className="size-5" strokeWidth={1.6} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-[0.95rem] font-medium text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-text-secondary">
                    {feature.description}
                  </p>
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
      </Container>
    </section>
  );
}
