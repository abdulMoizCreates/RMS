import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { AppShell } from "@/components/app/app-shell";
import { resolveAppSession } from "@/lib/app/session";

export const metadata: Metadata = {
  title: {
    default: "Workspace — RMS",
    template: "%s — RMS",
  },
};

export default async function AppLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const session = await resolveAppSession();

  if (!session) {
    redirect("/login");
  }

  return <AppShell session={session}>{children}</AppShell>;
}
