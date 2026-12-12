import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader, Panel } from "@/components/app/page-header";
import { StatusBadge } from "@/components/app/status-badge";
import { demoRestaurant } from "@/lib/app/demo-data";
import { resolveAppSession } from "@/lib/app/session";

export const metadata: Metadata = {
  title: "Settings",
};

const profileRows = [
  { label: "Restaurant name", value: demoRestaurant.name },
  { label: "Phone", value: demoRestaurant.phone },
  { label: "Email", value: demoRestaurant.email },
  { label: "Address", value: demoRestaurant.address },
];

export default async function SettingsPage() {
  const session = await resolveAppSession();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Restaurant profile and workspace configuration. These values are sample fixtures until onboarding and settings are connected to the database."
        actions={<StatusBadge tone="neutral">Read-only</StatusBadge>}
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <Panel
            title="Restaurant profile"
            description="Basic information shown across the workspace."
          >
            <dl className="divide-y divide-border">
              {profileRows.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4"
                >
                  <dt className="text-sm text-text-secondary">{row.label}</dt>
                  <dd className="text-sm font-medium text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Panel>

          <Panel
            title="Localisation"
            description="Used for money formatting and business-day boundaries."
          >
            <dl className="divide-y divide-border">
              <div className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
                <dt className="text-sm text-text-secondary">Currency</dt>
                <dd className="text-sm font-medium text-ink">
                  PKR — Pakistani rupee
                </dd>
              </div>
              <div className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
                <dt className="text-sm text-text-secondary">Time zone</dt>
                <dd className="text-sm font-medium text-ink">
                  {demoRestaurant.timezone}
                </dd>
              </div>
              <div className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
                <dt className="text-sm text-text-secondary">Service hours</dt>
                <dd className="text-sm font-medium text-ink">
                  {demoRestaurant.hours}
                </dd>
              </div>
            </dl>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Workspace access" description="Members and permissions.">
            <p className="text-sm leading-6 text-text-secondary">
              Role-based access is not enforced yet. The approved permission
              matrix and workspace memberships land in the next phase, after
              which this page will control who can manage staff, menu, reports
              and settings.
            </p>
            <Link
              href="/app/staff"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              Review sample team
              <ArrowRight className="size-4" strokeWidth={1.8} aria-hidden />
            </Link>
          </Panel>

          <Panel title="Signed-in account" description="Session for this preview.">
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-text-secondary">Name</dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {session?.name ?? "Preview user"}
                </dd>
              </div>
              <div>
                <dt className="text-text-secondary">Email</dt>
                <dd className="mt-0.5 truncate font-medium text-ink">
                  {session?.email ?? "—"}
                </dd>
              </div>
              <div>
                <dt className="text-text-secondary">Session</dt>
                <dd className="mt-0.5 font-medium text-ink">
                  {session?.kind === "demo"
                    ? "Temporary demo session"
                    : "Supabase account (preview access)"}
                </dd>
              </div>
            </dl>
            <p className="mt-4 border-t border-border pt-3 text-xs leading-5 text-text-secondary">
              Profile editing and security-sensitive account actions will use
              Supabase Auth flows rather than a custom form.
            </p>
          </Panel>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface-warm/60 p-5">
        <h2 className="text-sm font-semibold text-ink">
          Editing is intentionally unavailable
        </h2>
        <p className="mt-1.5 text-xs leading-5 text-text-secondary">
          The settings forms need server validation and database writes to be
          real. Showing save buttons before that would create a false success
          state, so this page stays read-only for now.
        </p>
      </div>
    </div>
  );
}
