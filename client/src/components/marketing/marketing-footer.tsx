import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/container";

const productLinks = [
  { label: "Features", href: "/#features" },
  { label: "Insights", href: "/#insights" },
  { label: "Pricing", href: "/#pricing" },
];

const companyLinks = [{ label: "About", href: "/#about" }];

const copyrightYear = 2026;

export function MarketingFooter() {
  return (
    <footer className="border-t border-border">
      <Container className="py-14 lg:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-6 text-text-secondary">
              Modern restaurant management for everyday service — orders,
              kitchen, tables and reports in one place.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-8 sm:gap-x-16">
            <nav aria-label="Product">
              <h2 className="text-sm font-medium text-ink">Product</h2>
              <ul className="mt-4 space-y-2.5">
                {productLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Company">
              <h2 className="text-sm font-medium text-ink">Company</h2>
              <ul className="mt-4 space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-sm font-medium text-ink">Account</h2>
              <Link
                href="/register"
                className="mt-4 inline-block text-sm text-text-secondary transition-colors hover:text-ink"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-secondary">
            © {copyrightYear} RMS. All rights reserved.
          </p>
          <p className="text-xs text-text-secondary">
            Restaurant Management System
          </p>
        </div>
      </Container>
    </footer>
  );
}
