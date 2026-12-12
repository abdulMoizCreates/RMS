"use client";

import { useState } from "react";
import { Banknote, ReceiptText, TrendingUp, Wallet } from "lucide-react";
import { SalesBarChart } from "@/components/app/charts";
import { MetricCard } from "@/components/app/metric-card";
import { Panel } from "@/components/app/page-header";
import {
  formatPkr,
  type DemoReport,
  type ReportRange,
} from "@/lib/app/demo-data";
import { cn } from "@/lib/utils";

const rangeOrder: ReportRange[] = ["today", "week", "month"];
const rangeLabels: Record<ReportRange, string> = {
  today: "Today",
  week: "Last 7 days",
  month: "Last 30 days",
};

export function ReportsView({
  reports,
}: {
  reports: Record<ReportRange, DemoReport>;
}) {
  const [range, setRange] = useState<ReportRange>("today");
  const report = reports[range];

  const paidShare = Math.round(
    (report.paidCash / report.orderValue) * 100,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select report range">
          {rangeOrder.map((option) => {
            const active = range === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setRange(option)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-accent bg-accent text-surface-white"
                    : "border-border bg-surface-white text-text-secondary hover:bg-surface-warm hover:text-ink",
                )}
              >
                {rangeLabels[option]}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-text-secondary">{report.periodLabel}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={TrendingUp}
          label="Order value"
          value={formatPkr(report.orderValue)}
          hint="Value of orders placed in this range"
        />
        <MetricCard
          icon={Wallet}
          label="Paid cash"
          value={formatPkr(report.paidCash)}
          hint={`${paidShare}% of order value collected`}
        />
        <MetricCard
          icon={ReceiptText}
          label="Orders"
          value={String(report.orders)}
          hint="Placed orders, excluding drafts"
        />
        <MetricCard
          icon={Banknote}
          label="Average order"
          value={formatPkr(report.avgOrderValue)}
          hint="Order value divided by orders"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Panel
          title={report.seriesLabel}
          description="Sample order value for the selected range."
          contentClassName="pt-3"
        >
          <SalesBarChart
            data={report.series}
            ariaLabel={`Sample ${report.seriesLabel.toLowerCase()} for ${rangeLabels[range]}`}
          />
        </Panel>

        <div className="space-y-6">
          <Panel title="Order types" description="Share of orders in range.">
            <ul className="space-y-4">
              {report.orderTypes.map((type) => (
                <li key={type.label}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-text-secondary">{type.label}</span>
                    <span className="tabular-nums font-medium text-ink">
                      {type.orders} orders · {type.share}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-warm">
                    <div
                      className="h-full rounded-full bg-accent/70"
                      style={{ width: `${type.share}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Payments" description="Cash is the only MVP payment method.">
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-text-secondary">Paid cash</dt>
                <dd className="tabular-nums font-medium text-ink">
                  {formatPkr(report.paidCash)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-text-secondary">Unpaid balance</dt>
                <dd className="tabular-nums font-medium text-ink">
                  {formatPkr(report.unpaid)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
                <dt className="text-text-secondary">Order value</dt>
                <dd className="tabular-nums font-medium text-ink">
                  {formatPkr(report.orderValue)}
                </dd>
              </div>
            </dl>
          </Panel>
        </div>
      </div>

      <Panel
        title={report.breakdownTitle}
        description="Sample totals for the selected range."
        contentClassName="p-0"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="border-b border-border text-xs text-text-secondary">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Period</th>
                <th scope="col" className="px-5 py-3 text-right font-medium">Orders</th>
                <th scope="col" className="px-5 py-3 text-right font-medium">Order value</th>
                <th scope="col" className="px-5 py-3 text-right font-medium">Paid cash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {report.breakdown.map((row) => (
                <tr key={row.label} className="hover:bg-surface-warm/40">
                  <td className="px-5 py-3 font-medium text-ink">{row.label}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-text-secondary">
                    {row.orders}
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums text-ink">
                    {formatPkr(row.orderValue)}
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums text-ink">
                    {formatPkr(row.paid)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="rounded-lg border border-border bg-surface-warm/60 p-5">
        <h2 className="text-sm font-semibold text-ink">How to read these figures</h2>
        <ul className="mt-2 space-y-1.5 text-xs leading-5 text-text-secondary">
          <li>
            Order value is the value of orders placed — it is not profit.
            Ingredient and operating costs are outside the MVP.
          </li>
          <li>
            Paid cash is shown separately from order value because an order can
            be completed before payment is recorded.
          </li>
          <li>
            Cancelled orders stay in history and are excluded from sales totals.
          </li>
          <li>
            These are sample fixtures, not queried figures, until the reports
            layer is connected.
          </li>
        </ul>
      </div>
    </div>
  );
}
