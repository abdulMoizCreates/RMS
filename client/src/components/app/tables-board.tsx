"use client";

import { useState } from "react";
import Link from "next/link";
import { Armchair } from "lucide-react";
import { TableStatusBadge } from "@/components/app/status-badge";
import {
  type DemoTable,
  type TableStatus,
} from "@/lib/app/demo-data";
import { cn } from "@/lib/utils";

type StatusFilter = "all" | TableStatus;

const filters: StatusFilter[] = ["all", "available", "occupied", "inactive"];
const filterLabels: Record<StatusFilter, string> = {
  all: "All tables",
  available: "Available",
  occupied: "Occupied",
  inactive: "Inactive",
};

export function TablesBoard({ tables }: { tables: DemoTable[] }) {
  const [filter, setFilter] = useState<StatusFilter>("all");

  const counts = tables.reduce<Record<string, number>>((accumulator, table) => {
    accumulator[table.status] = (accumulator[table.status] ?? 0) + 1;
    return accumulator;
  }, {});

  const visible = tables.filter(
    (table) => filter === "all" || table.status === filter,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter tables by status">
          {filters.map((status) => {
            const count =
              status === "all" ? tables.length : (counts[status] ?? 0);
            const active = filter === status;

            return (
              <button
                key={status}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(status)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-accent bg-accent text-surface-white"
                    : "border-border bg-surface-white text-text-secondary hover:bg-surface-warm hover:text-ink",
                )}
              >
                {filterLabels[status]} · {count}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-text-secondary">
          {counts.occupied ?? 0} occupied · {counts.available ?? 0} available ·{" "}
          {counts.inactive ?? 0} inactive
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((table) => (
          <article
            key={table.id}
            className={cn(
              "rounded-lg border bg-surface-white p-5",
              table.status === "occupied"
                ? "border-warning/30"
                : "border-border",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-md",
                    table.status === "available" && "bg-success/10 text-success",
                    table.status === "occupied" && "bg-warning/10 text-warning",
                    table.status === "inactive" && "bg-surface-warm text-text-secondary",
                  )}
                >
                  <Armchair className="size-5" strokeWidth={1.6} aria-hidden />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-ink">
                    {table.label}
                  </h2>
                  <p className="text-xs text-text-secondary">
                    Seats {table.capacity}
                  </p>
                </div>
              </div>
              <TableStatusBadge status={table.status} />
            </div>

            <div className="mt-4 border-t border-border pt-3 text-sm">
              {table.status === "occupied" ? (
                <div className="space-y-1.5">
                  <p className="text-text-secondary">
                    Order{" "}
                    <Link
                      href={`/app/orders?q=${encodeURIComponent(table.orderNumber ?? "")}`}
                      className="font-medium text-ink underline-offset-4 hover:underline"
                    >
                      {table.orderNumber}
                    </Link>
                  </p>
                  <p className="text-xs text-text-secondary">
                    Occupied since {table.occupiedSince}
                  </p>
                </div>
              ) : null}

              {table.status === "available" ? (
                <p className="text-text-secondary">
                  Ready for the next dine-in order.
                </p>
              ) : null}

              {table.status === "inactive" ? (
                <p className="text-text-secondary">
                  Not assignable while inactive.
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <p className="text-xs leading-5 text-text-secondary">
        A table can hold at most one active dine-in order. Sample assignments
        only — no table state is saved.
      </p>
    </div>
  );
}
