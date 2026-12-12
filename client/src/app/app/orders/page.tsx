import type { Metadata } from "next";
import { OrdersTable } from "@/components/app/orders-table";
import { PageHeader } from "@/components/app/page-header";
import { StatusBadge } from "@/components/app/status-badge";
import { demoOrders } from "@/lib/app/demo-data";

export const metadata: Metadata = {
  title: "Orders",
};

export const instant = false;

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const initialQuery = q?.slice(0, 80) ?? "";

  return (
    <div className="space-y-6">
      <PageHeader
        title="Orders"
        description="Browse today's sample order book. Filters and search work on the sample records; status changes arrive with the order workflow."
        actions={<StatusBadge tone="neutral">Sample data</StatusBadge>}
      />
      <OrdersTable orders={demoOrders} initialQuery={initialQuery} />
    </div>
  );
}
