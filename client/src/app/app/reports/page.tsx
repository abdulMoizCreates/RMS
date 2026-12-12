import type { Metadata } from "next";
import { PageHeader } from "@/components/app/page-header";
import { ReportsView } from "@/components/app/reports-view";
import { StatusBadge } from "@/components/app/status-badge";
import { demoReports } from "@/lib/app/demo-data";

export const metadata: Metadata = {
  title: "Reports",
};

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Sample sales summaries for the demo restaurant. Live reporting will query the database with the restaurant's timezone and currency."
        actions={<StatusBadge tone="neutral">Sample data</StatusBadge>}
      />
      <ReportsView reports={demoReports} />
    </div>
  );
}
