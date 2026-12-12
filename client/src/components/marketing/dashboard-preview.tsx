import { LayoutDashboard, ShoppingCart, ReceiptText, UtensilsCrossed, Armchair, TrendingUp } from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: ShoppingCart, label: "POS" },
  { icon: ReceiptText, label: "Orders" },
  { icon: UtensilsCrossed, label: "Menu" },
  { icon: Armchair, label: "Tables" },
  { icon: TrendingUp, label: "Reports" },
];

const kpis = [
  { label: "Total sales", value: "Rs 84,200" },
  { label: "Orders", value: "36" },
  { label: "Active tables", value: "5 / 12" },
];

const chartValues = [28, 45, 40, 62, 54, 78, 72];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const chartWidth = 340;
const chartHeight = 132;
const pad = 10;
const step = (chartWidth - pad * 2) / (chartValues.length - 1);
const points = chartValues.map((value, index) => {
  const x = pad + index * step;
  const y = chartHeight - pad - (value / 100) * (chartHeight - pad * 2);
  return `${x.toFixed(1)},${y.toFixed(1)}`;
});
const linePoints = points.join(" ");
const areaPoints = `${pad},${chartHeight - pad} ${linePoints} ${chartWidth - pad},${chartHeight - pad}`;

export function DashboardPreview() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -right-10 -top-10 hidden size-[24rem] rounded-full border border-accent/25 sm:block"
      />
      <div
        aria-hidden
        className="absolute inset-x-6 bottom-8 top-8 rounded-2xl bg-surface-warm"
      />

      <div className="relative overflow-hidden rounded-xl border border-border bg-surface-white shadow-[0_28px_70px_-45px_rgba(41,39,36,0.5)]">
        <div className="flex">
          <div className="hidden w-36 shrink-0 flex-col bg-ink px-3 py-4 text-surface-white sm:flex">
            <p className="px-2 text-sm font-semibold tracking-[-0.02em]">RMS</p>
            <ul className="mt-5 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className={
                      item.active
                        ? "flex items-center gap-2 rounded-md bg-accent px-2 py-1.5 text-[0.7rem] font-medium text-surface-white"
                        : "flex items-center gap-2 rounded-md px-2 py-1.5 text-[0.7rem] text-surface-white/70"
                    }
                  >
                    <Icon className="size-3.5" strokeWidth={1.7} aria-hidden />
                    {item.label}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="min-w-0 flex-1 p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-ink">Dashboard</p>
                <p className="mt-0.5 text-[0.68rem] text-text-secondary">
                  Today · Asia/Karachi
                </p>
              </div>
              <span className="rounded-full bg-surface-warm px-2 py-1 text-[0.62rem] font-medium text-text-secondary">
                Sample data
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg border border-border bg-surface-white p-2.5"
                >
                  <p className="text-[0.62rem] text-text-secondary">
                    {kpi.label}
                  </p>
                  <p className="mt-1 truncate text-[0.82rem] font-semibold tracking-[-0.02em] text-ink">
                    {kpi.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-lg border border-border p-3">
              <div className="flex items-center justify-between">
                <p className="text-[0.72rem] font-medium text-ink">
                  Sales this week
                </p>
                <p className="text-[0.62rem] text-text-secondary">PKR</p>
              </div>
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="mt-2 h-auto w-full"
                role="img"
                aria-label="Sample weekly sales chart"
              >
                <defs>
                  <linearGradient id="preview-chart-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#895744" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#895744" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[0.25, 0.5, 0.75].map((ratio) => (
                  <line
                    key={ratio}
                    x1={pad}
                    x2={chartWidth - pad}
                    y1={pad + ratio * (chartHeight - pad * 2)}
                    y2={pad + ratio * (chartHeight - pad * 2)}
                    stroke="#E8E3DC"
                    strokeWidth="1"
                  />
                ))}
                <polygon points={areaPoints} fill="url(#preview-chart-fill)" />
                <polyline
                  points={linePoints}
                  fill="none"
                  stroke="#895744"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {points.map((point) => {
                  const [x, y] = point.split(",");
                  return (
                    <circle
                      key={point}
                      cx={x}
                      cy={y}
                      r="2.4"
                      fill="#FBFAF7"
                      stroke="#895744"
                      strokeWidth="1.6"
                    />
                  );
                })}
              </svg>
              <div className="mt-1 flex justify-between px-1 text-[0.55rem] text-text-secondary">
                {days.map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-lg bg-surface-warm px-3 py-2">
              <p className="text-[0.66rem] text-text-secondary">Order status</p>
              <div className="flex gap-1.5">
                <span className="rounded-full bg-surface-white px-2 py-0.5 text-[0.58rem] font-medium text-ink/75">
                  4 placed
                </span>
                <span className="rounded-full bg-surface-white px-2 py-0.5 text-[0.58rem] font-medium text-ink/75">
                  3 preparing
                </span>
                <span className="rounded-full bg-surface-white px-2 py-0.5 text-[0.58rem] font-medium text-ink/75">
                  2 ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute -bottom-6 -left-6 hidden w-56 rounded-lg border border-border bg-surface-white p-3 shadow-[0_18px_40px_-28px_rgba(41,39,36,0.5)] sm:block"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-md bg-surface-warm text-accent">
            <ReceiptText className="size-4" strokeWidth={1.7} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-ink">
              New order #1042
            </p>
            <p className="text-[0.68rem] text-text-secondary">
              Table 4 · 2 items · Rs 1,850
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
