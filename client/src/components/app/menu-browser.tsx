"use client";

import { useState } from "react";
import { Search, UtensilsCrossed, X } from "lucide-react";
import {
  demoMenuCategories,
  formatPkr,
  type DemoMenuCategory,
  type DemoMenuItem,
} from "@/lib/app/demo-data";
import { cn } from "@/lib/utils";

type CategoryFilter = "All" | DemoMenuCategory;

const categoryFilters: CategoryFilter[] = ["All", ...demoMenuCategories];

export function MenuBrowser({ items }: { items: DemoMenuItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");

  const normalizedQuery = query.trim().toLowerCase();
  const visible = items.filter((item) => {
    const matchesCategory =
      category === "All" || item.category === category;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [item.name, item.description, item.category]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  const availableCount = items.filter((item) => item.available).length;
  const visibleAvailable = visible.filter((item) => item.available).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-surface-white p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
          {categoryFilters.map((filter) => {
            const count =
              filter === "All"
                ? items.length
                : items.filter((item) => item.category === filter).length;
            const active = category === filter;

            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(filter)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-accent bg-accent text-surface-white"
                    : "border-border bg-surface-white text-text-secondary hover:bg-surface-warm hover:text-ink",
                )}
              >
                {filter} · {count}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="menu-search" className="sr-only">
            Search menu
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary"
            strokeWidth={1.7}
            aria-hidden
          />
          <input
            id="menu-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search dishes or drinks…"
            className="h-10 w-full rounded-md border border-border bg-surface-white pl-9 pr-3 text-sm text-ink placeholder:text-text-secondary/80 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-secondary">
        <p>
          {visible.length} of {items.length} sample items shown ·{" "}
          {visibleAvailable} available to order
        </p>
        <p>{items.length - availableCount} unavailable in the full menu</p>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface-white p-12 text-center">
          <UtensilsCrossed
            className="mx-auto size-6 text-text-secondary"
            strokeWidth={1.6}
            aria-hidden
          />
          <p className="mt-3 text-sm font-medium text-ink">
            No menu items match these filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs font-medium text-ink hover:bg-surface-warm"
          >
            <X className="size-3.5" strokeWidth={1.8} aria-hidden />
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((item) => (
            <article
              key={item.id}
              className={cn(
                "flex flex-col rounded-lg border border-border bg-surface-white p-5",
                !item.available && "bg-surface-warm/50",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[0.7rem] uppercase tracking-[0.12em] text-text-secondary">
                    {item.category}
                  </p>
                  <h2
                    className={cn(
                      "mt-1 text-sm font-semibold leading-5 text-ink",
                      !item.available && "text-ink/60",
                    )}
                  >
                    {item.name}
                  </h2>
                </div>
                <p className="shrink-0 text-sm font-semibold tabular-nums text-ink">
                  {formatPkr(item.price)}
                </p>
              </div>

              <p className="mt-2 flex-1 text-xs leading-5 text-text-secondary">
                {item.description}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 text-xs font-medium",
                    item.available ? "text-success" : "text-text-secondary",
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      item.available ? "bg-success" : "bg-text-secondary/40",
                    )}
                    aria-hidden
                  />
                  {item.available ? "Available" : "Unavailable"}
                </span>
                {!item.available ? (
                  <span className="text-right text-[0.68rem] leading-4 text-text-secondary">
                    Cannot be added to new orders
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
