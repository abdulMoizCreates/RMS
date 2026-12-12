"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/app/status-badge";
import {
  formatPkr,
  orderStatusLabels,
  orderTypeLabels,
  type DemoOrder,
  type OrderStatus,
} from "@/lib/app/demo-data";
import { cn } from "@/lib/utils";

type StatusFilter = "all" | OrderStatus;

const filterOrder: StatusFilter[] = [
  "all",
  "placed",
  "preparing",
  "ready",
  "completed",
  "cancelled",
];

const filterLabels: Record<StatusFilter, string> = {
  all: "All",
  placed: "Placed",
  preparing: "Preparing",
  ready: "Ready",
  completed: "Completed",
  cancelled: "Cancelled",
};

export function OrdersTable({
  orders,
  initialQuery,
}: Readonly<{ orders: DemoOrder[]; initialQuery: string }>) {
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState<StatusFilter>("all");

  const counts = orders.reduce<Record<string, number>>(
    (accumulator, order) => {
      accumulator[order.status] = (accumulator[order.status] ?? 0) + 1;
      return accumulator;
    },
    {},
  );

  const normalizedQuery = query.trim().toLowerCase();
  const visible = orders.filter((order) => {
    const matchesStatus = status === "all" || order.status === status;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [
        order.number,
        order.customer,
        order.table ?? "",
        orderTypeLabels[order.type],
        orderStatusLabels[order.status],
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

    return matchesStatus && matchesQuery;
  });

  const hasFilters = normalizedQuery.length > 0 || status !== "all";

  return (
    <div className="rounded-lg border border-border bg-surface-white">
      <div className="flex flex-col gap-3 border-b border-border p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by status">
          {filterOrder.map((filter) => {
            const count =
              filter === "all" ? orders.length : (counts[filter] ?? 0);
            const active = status === filter;

            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => setStatus(filter)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-accent bg-accent text-surface-white"
                    : "border-border bg-surface-white text-text-secondary hover:bg-surface-warm hover:text-ink",
                )}
              >
                {filterLabels[filter]} · {count}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="orders-search" className="sr-only">
            Search orders
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary"
            strokeWidth={1.7}
            aria-hidden
          />
          <input
            id="orders-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Order number, customer, table…"
            className="h-10 w-full rounded-md border border-border bg-surface-white pl-9 pr-3 text-sm text-ink placeholder:text-text-secondary/80 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[880px] text-left text-sm">
          <thead className="border-b border-border text-xs text-text-secondary">
            <tr>
              <th scope="col" className="px-5 py-3 font-medium">Order</th>
              <th scope="col" className="px-5 py-3 font-medium">Customer</th>
              <th scope="col" className="px-5 py-3 font-medium">Type</th>
              <th scope="col" className="px-5 py-3 text-right font-medium">Items</th>
              <th scope="col" className="px-5 py-3 text-right font-medium">Amount</th>
              <th scope="col" className="px-5 py-3 font-medium">Payment</th>
              <th scope="col" className="px-5 py-3 font-medium">Status</th>
              <th scope="col" className="px-5 py-3 font-medium">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {visible.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-5 py-12 text-center">
                  <p className="text-sm font-medium text-ink">
                    No orders match these filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setStatus("all");
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs font-medium text-ink hover:bg-surface-warm"
                  >
                    <X className="size-3.5" strokeWidth={1.8} aria-hidden />
                    Clear filters
                  </button>
                </td>
              </tr>
            ) : (
              visible.map((order) => (
                <tr key={order.id} className="hover:bg-surface-warm/40">
                  <td className="px-5 py-3 font-medium text-ink">
                    {order.number}
                  </td>
                  <td className="px-5 py-3 text-text-secondary">
                    {order.customer}
                  </td>
                  <td className="px-5 py-3 text-text-secondary">
                    {order.type === "dine_in"
                      ? `${orderTypeLabels[order.type]} · ${order.table}`
                      : orderTypeLabels[order.type]}
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums text-text-secondary">
                    {order.items}
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums text-ink">
                    {formatPkr(order.total)}
                  </td>
                  <td className="px-5 py-3">
                    <PaymentStatusBadge status={order.payment} />
                  </td>
                  <td className="px-5 py-3">
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-text-secondary">
                    {order.time}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-3 text-xs text-text-secondary">
        <p>
          Showing {visible.length} of {orders.length} sample orders
          {hasFilters ? " with active filters" : ""}.
        </p>
        <p>Sample records — no customer data is stored.</p>
      </div>
    </div>
  );
}
