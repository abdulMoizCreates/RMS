import type { Metadata } from "next";
import { MenuBrowser } from "@/components/app/menu-browser";
import { PageHeader } from "@/components/app/page-header";
import { StatusBadge } from "@/components/app/status-badge";
import { demoMenuItems } from "@/lib/app/demo-data";

export const metadata: Metadata = {
  title: "Menu",
};

export default function MenuPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Menu"
        description="Sample categories and items from the demo restaurant. Editing, archiving and availability controls arrive with the menu schema."
        actions={<StatusBadge tone="neutral">Sample data</StatusBadge>}
      />
      <MenuBrowser items={demoMenuItems} />
    </div>
  );
}
