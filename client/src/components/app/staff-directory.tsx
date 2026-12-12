"use client";

import { useState } from "react";
import { Search, Users, X } from "lucide-react";
import { MemberStatusBadge } from "@/components/app/status-badge";
import {
  type DemoMember,
  type MemberRole,
} from "@/lib/app/demo-data";
import { cn } from "@/lib/utils";

type RoleFilter = "All" | MemberRole;

const roles: MemberRole[] = [
  "Owner",
  "Manager",
  "Cashier",
  "Waiter",
  "Kitchen",
];

const roleFilters: RoleFilter[] = ["All", ...roles];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function StaffDirectory({ members }: { members: DemoMember[] }) {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState<RoleFilter>("All");

  const normalizedQuery = query.trim().toLowerCase();
  const visible = members.filter((member) => {
    const matchesRole = role === "All" || member.role === role;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [member.name, member.email, member.role, member.status]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

    return matchesRole && matchesQuery;
  });

  const activeCount = members.filter(
    (member) => member.status === "Active",
  ).length;
  const invitedCount = members.filter(
    (member) => member.status === "Invited",
  ).length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-surface-white p-5">
          <p className="text-sm text-text-secondary">Members</p>
          <p className="mt-2 text-2xl font-semibold text-ink">{members.length}</p>
        </div>
        <div className="rounded-lg border border-border bg-surface-white p-5">
          <p className="text-sm text-text-secondary">Active</p>
          <p className="mt-2 text-2xl font-semibold text-ink">{activeCount}</p>
        </div>
        <div className="rounded-lg border border-border bg-surface-white p-5">
          <p className="text-sm text-text-secondary">Pending invitations</p>
          <p className="mt-2 text-2xl font-semibold text-ink">{invitedCount}</p>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface-white">
        <div className="flex flex-col gap-3 border-b border-border p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by role">
            {roleFilters.map((filter) => {
              const count =
                filter === "All"
                  ? members.length
                  : members.filter((member) => member.role === filter).length;
              const active = role === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRole(filter)}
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
            <label htmlFor="staff-search" className="sr-only">
              Search staff
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary"
              strokeWidth={1.7}
              aria-hidden
            />
            <input
              id="staff-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, email or role…"
              className="h-10 w-full rounded-md border border-border bg-surface-white pl-9 pr-3 text-sm text-ink placeholder:text-text-secondary/80 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-border text-xs text-text-secondary">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Member</th>
                <th scope="col" className="px-5 py-3 font-medium">Role</th>
                <th scope="col" className="px-5 py-3 font-medium">Status</th>
                <th scope="col" className="px-5 py-3 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {visible.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center">
                    <Users
                      className="mx-auto size-6 text-text-secondary"
                      strokeWidth={1.6}
                      aria-hidden
                    />
                    <p className="mt-3 text-sm font-medium text-ink">
                      No members match these filters.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setRole("All");
                      }}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs font-medium text-ink hover:bg-surface-warm"
                    >
                      <X className="size-3.5" strokeWidth={1.8} aria-hidden />
                      Clear filters
                    </button>
                  </td>
                </tr>
              ) : (
                visible.map((member) => (
                  <tr key={member.id} className="hover:bg-surface-warm/40">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-warm text-xs font-semibold text-accent">
                          {initials(member.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-ink">
                            {member.name}
                          </p>
                          <p className="truncate text-xs text-text-secondary">
                            {member.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-text-secondary">
                      {member.role}
                    </td>
                    <td className="px-5 py-3">
                      <MemberStatusBadge status={member.status} />
                    </td>
                    <td className="px-5 py-3 text-text-secondary">
                      {member.joined}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-border px-5 py-3 text-xs text-text-secondary">
          Showing {visible.length} of {members.length} sample members. Invited
          members cannot sign in until they accept.
        </div>
      </div>

      <p className="text-xs leading-5 text-text-secondary">
        Role labels are provisional. The final role-to-permission matrix is
        still to be approved, and navigation access will follow those
        permissions rather than these labels.
      </p>
    </div>
  );
}
