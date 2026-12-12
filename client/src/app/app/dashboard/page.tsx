import type { Metadata } from "next";
import Link from "next/link";
import {
  Armchair,
  ArrowRight,
  BarChart3,
  ChefHat,
  CircleDollarSign,
  Clock,
  ReceiptText,
  ShoppingBag,
} from "lucide-react";
import { CategoryDonut, SalesBarChart } from "@/components/app/charts";
import { MetricCard } from "@/components/app/metric-card";
import { PageHeader, Panel } from "@/components/app/page-header";
import {
  OrderStatusBadge,
  StatusBadge,
} from "@/components/app/status-badge";
import {
  demoDashboard,
  demoOrders,
  demoRestaurant,
  demoStaff,
  formatPkr,
  orderTypeLabels,
} from "@/lib/app/demo-data";

export const metadata: Metadata = {
  title: "Dashboard",
};

const statusOrder = [
  "placed",
  "preparing",
  "ready",
  "completed",
  "cancelled",
] as const;

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function DashboardPage() {
  const activeStaff = demoStaff
    .filter((member) => member.status === "Active")
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description={`Today at ${demoRestaurant.name} — sales, orders, tables and the kitchen queue in one view.`}
        actions={<StatusBadge tone="neutral">Sample data</StatusBadge>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={CircleDollarSign}
          label="Paid sales today"
          value={formatPkr(demoDashboard.paidSales)}
          hint={`of ${formatPkr(demoDashboard.orderValue)} order value collected in cash`}
        />
        <MetricCard
          icon={ShoppingBag}
          label="Orders today"
          value={String(demoDashboard.orders)}
          hint={`${demoDashboard.kitchenQueue} still in the kitchen queue`}
        />
        <MetricCard
          icon={Armchair}
          label="Tables occupied"
          value={`${demoDashboard.tablesOccupied} of ${demoDashboard.tablesTotal}`}
          hint="One table is inactive and cannot be assigned"
        />
        <MetricCard
          icon={ReceiptText}
          label="Average order value"
          value={formatPkr(demoDashboard.avgOrderValue)}
          hint="Order value divided by orders placed today"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Panel
          title="Sales through the day"
          description="Order value by hour. Sample figures, not live revenue."
          contentClassName="pt-3"
        >
          <SalesBarChart
            data={demoDashboard.hourlySales}
            ariaLabel="Sample sales by hour from 11 AM to 10 PM"
          />
        </Panel>

        <Panel
          title="Order status"
          description="Today's orders by current status."
          action={
            <Link
              href="/app/orders"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent underline-offset-4 hover:underline"
            >
              View orders
              <ArrowRight className="size-3.5" strokeWidth={1.8} aria-hidden />
            </Link>
          }
        >
          <ul className="space-y-3.5">
            {statusOrder.map((status) => {
              const count = demoDashboard.statusCounts[status];
              const share = Math.round((count / demoDashboard.orders) * 100);

              return (
                <li key={status}>
                  <div className="flex items-center justify-between gap-3">
                    <OrderStatusBadge status={status} />
                    <span className="text-sm tabular-nums text-text-secondary">
                      {count} · {share}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-warm">
                    <div
                      className="h-full rounded-full bg-accent/70"
                      style={{ width: `${share}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 border-t border-border pt-3 text-xs leading-5 text-text-secondary">
            Cancelled orders stay in history and are excluded from paid sales.
          </p>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Panel
          title="Recent orders"
          description="Latest activity from the sample order book."
          action={
            <Link
              href="/app/orders"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent underline-offset-4 hover:underline"
            >
              View all
              <ArrowRight className="size-3.5" strokeWidth={1.8} aria-hidden />
            </Link>
          }
          contentClassName="p-0"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-border text-xs text-text-secondary">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">Order</th>
                  <th scope="col" className="px-5 py-3 font-medium">Customer</th>
                  <th scope="col" className="px-5 py-3 font-medium">Type</th>
                  <th scope="col" className="px-5 py-3 text-right font-medium">Amount</th>
                  <th scope="col" className="px-5 py-3 font-medium">Status</th>
                  <th scope="col" className="px-5 py-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {demoOrders.slice(0, 6).map((order) => (
                  <tr key={order.id} className="hover:bg-surface-warm/40">
                    <td className="px-5 py-3">
                      <Link
                        href={`/app/orders?q=${encodeURIComponent(order.number)}`}
                        className="font-medium text-ink underline-offset-4 hover:underline"
                      >
                        {order.number}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-text-secondary">
                      {order.customer}
                    </td>
                    <td className="px-5 py-3 text-text-secondary">
                      {order.type === "dine_in"
                        ? `${orderTypeLabels[order.type]} · ${order.table}`
                        : orderTypeLabels[order.type]}
                    </td>
                    <td className="px-5 py-3 text-right tabular-nums text-ink">
                      {formatPkr(order.total)}
                    </td>
                    <td className="px-5 py-3">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-text-secondary">
                      {order.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel title="Restaurant status" description="Sample service state for today.">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Clock className="size-4" strokeWidth={1.7} aria-hidden />
                Service hours
              </div>
              <span className="text-sm font-medium text-ink">
                {demoRestaurant.hours}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <ChefHat className="size-4" strokeWidth={1.7} aria-hidden />
                Kitchen queue
              </div>
              <span className="text-sm font-medium text-ink">
                {demoDashboard.kitchenQueue} tickets
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Armchair className="size-4" strokeWidth={1.7} aria-hidden />
                Tables
              </div>
              <span className="text-sm font-medium text-ink">
                {demoDashboard.tablesOccupied} of {demoDashboard.tablesTotal}
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-warm">
              <div
                className="h-full rounded-full bg-accent/70"
                style={{
                  width: `${(demoDashboard.tablesOccupied / demoDashboard.tablesTotal) * 100}%`,
                }}
              />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
              <StatusBadge tone="success">Open now</StatusBadge>
              <Link
                href="/app/tables"
                className="text-xs font-medium text-accent underline-offset-4 hover:underline"
              >
                View tables
              </Link>
            </div>
          </Panel>

          <Panel title="Shortcuts">
            <ul className="divide-y divide-border text-sm">
              {[
                {
                  href: "/app/orders",
                  label: "Review today's orders",
                  icon: ReceiptText,
                },
                {
                  href: "/app/menu",
                  label: "Check menu availability",
                  icon: ShoppingBag,
                },
                {
                  href: "/app/reports",
                  label: "Open sales reports",
                  icon: BarChart3,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between gap-3 py-2.5 text-ink hover:text-accent"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className="size-4 text-text-secondary"
                          strokeWidth={1.7}
                          aria-hidden
                        />
                        {item.label}
                      </span>
                      <ArrowRight
                        className="size-3.5 text-text-secondary"
                        strokeWidth={1.8}
                        aria-hidden
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Panel>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          title="Sales by category"
          description="Share of sample order value by menu category."
        >
          <CategoryDonut
            data={demoDashboard.categorySales}
            ariaLabel="Sample share of sales by menu category"
          />
        </Panel>

        <Panel
          title="Staff on shift"
          description="Active members from the sample team."
          action={
            <Link
              href="/app/staff"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent underline-offset-4 hover:underline"
            >
              View staff
              <ArrowRight className="size-3.5" strokeWidth={1.8} aria-hidden />
            </Link>
          }
        >
          <ul className="divide-y divide-border">
            {activeStaff.map((member) => (
              <li
                key={member.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-warm text-xs font-semibold text-accent">
                    {initials(member.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">
                      {member.name}
                    </p>
                    <p className="text-xs text-text-secondary">{member.role}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 text-xs text-text-secondary">
                  <span
                    className="size-1.5 rounded-full bg-success"
                    aria-hidden
                  />
                  On shift
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 border-t border-border pt-3 text-xs leading-5 text-text-secondary">
            Roles shown here are sample labels. Permission rules arrive with
            workspace membership.
          </p>
        </Panel>
      </div>
    </div>
  );
}
