import type { Metadata } from "next";
import { PageHeader } from "@/components/app/page-header";
import { StatusBadge } from "@/components/app/status-badge";
import { TablesBoard } from "@/components/app/tables-board";
import { demoTables } from "@/lib/app/demo-data";

export const metadata: Metadata = {
  title: "Tables",
};

export default function TablesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Tables"
        description="Sample floor plan with availability and current dine-in assignments. Creating tables and assigning orders arrive with the tables schema."
        actions={<StatusBadge tone="neutral">Sample data</StatusBadge>}
      />
      <TablesBoard tables={demoTables} />
    </div>
  );
}
