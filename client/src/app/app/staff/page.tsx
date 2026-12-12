import type { Metadata } from "next";
import { PageHeader } from "@/components/app/page-header";
import { StaffDirectory } from "@/components/app/staff-directory";
import { StatusBadge } from "@/components/app/status-badge";
import { demoStaff } from "@/lib/app/demo-data";

export const metadata: Metadata = {
  title: "Staff",
};

export default function StaffPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Staff"
        description="Sample team list for the demo workspace. Invitations, role changes and deactivation arrive with workspace membership and the approved permission matrix."
        actions={<StatusBadge tone="neutral">Sample data</StatusBadge>}
      />
      <StaffDirectory members={demoStaff} />
    </div>
  );
}
