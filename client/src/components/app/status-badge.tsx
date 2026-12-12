import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type {
  MemberStatus,
  OrderStatus,
  PaymentStatus,
  TableStatus,
} from "@/lib/app/demo-data";

type Tone = "success" | "warning" | "danger" | "info" | "neutral" | "accent";

const toneClasses: Record<Tone, string> = {
  success: "border-success/20 bg-success/10 text-success",
  warning: "border-warning/20 bg-warning/10 text-warning",
  danger: "border-danger/20 bg-danger/10 text-danger",
  info: "border-info/20 bg-info/10 text-info",
  neutral: "border-border bg-surface-warm text-text-secondary",
  accent: "border-accent/20 bg-accent/10 text-accent",
};

export function StatusBadge({
  tone,
  children,
  className,
}: Readonly<{ tone: Tone; children: ReactNode; className?: string }>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium leading-none",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const orderStatusTones: Record<OrderStatus, Tone> = {
  placed: "info",
  preparing: "warning",
  ready: "accent",
  completed: "success",
  cancelled: "danger",
};

const paymentStatusTones: Record<PaymentStatus, Tone> = {
  paid: "success",
  unpaid: "warning",
};

const tableStatusTones: Record<TableStatus, Tone> = {
  available: "success",
  occupied: "warning",
  inactive: "neutral",
};

const memberStatusTones: Record<MemberStatus, Tone> = {
  Active: "success",
  Invited: "info",
  Inactive: "neutral",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <StatusBadge tone={orderStatusTones[status]}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </StatusBadge>
  );
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <StatusBadge tone={paymentStatusTones[status]}>
      {status === "paid" ? "Paid" : "Unpaid"}
    </StatusBadge>
  );
}

export function TableStatusBadge({ status }: { status: TableStatus }) {
  return (
    <StatusBadge tone={tableStatusTones[status]}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </StatusBadge>
  );
}

export function MemberStatusBadge({ status }: { status: MemberStatus }) {
  return <StatusBadge tone={memberStatusTones[status]}>{status}</StatusBadge>;
}
