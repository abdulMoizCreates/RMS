import { formatPkr } from "@/lib/app/demo-data";

const currencyFormatter = new Intl.NumberFormat("en-US");

function formatCompact(value: number) {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(value % 1000000 === 0 ? 0 : 1)}M`;
  }
  if (value >= 1000) {
    return `${Math.round(value / 1000)}k`;
  }
  return currencyFormatter.format(value);
}

export function SalesBarChart({
  data,
  ariaLabel,
}: Readonly<{
  data: { label: string; value: number }[];
  ariaLabel: string;
}>) {
  const width = 640;
  const height = 240;
  const padding = { top: 12, right: 8, bottom: 26, left: 42 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const rawMax = Math.max(...data.map((point) => point.value), 1);
  const magnitude = 10 ** Math.floor(Math.log10(rawMax));
  const maxValue = Math.ceil(rawMax / magnitude) * magnitude;
  const midpoint = maxValue / 2;

  const slotWidth = plotWidth / data.length;
  const barWidth = Math.min(slotWidth * 0.55, 46);
  const labelStep = data.length > 8 ? 2 : 1;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full"
      role="img"
      aria-label={ariaLabel}
    >
      {[0, midpoint, maxValue].map((value) => {
        const y = padding.top + plotHeight - (value / maxValue) * plotHeight;
        return (
          <g key={value}>
            <line
              x1={padding.left}
              x2={width - padding.right}
              y1={y}
              y2={y}
              stroke="#E8E3DC"
              strokeWidth="1"
            />
            <text
              x={padding.left - 8}
              y={y + 3}
              textAnchor="end"
              fontSize="10"
              fill="#716D67"
            >
              {formatCompact(value)}
            </text>
          </g>
        );
      })}

      {data.map((point, index) => {
        const barHeight = (point.value / maxValue) * plotHeight;
        const x =
          padding.left +
          index * slotWidth +
          (slotWidth - barWidth) / 2;
        const y = padding.top + plotHeight - barHeight;

        return (
          <g key={point.label}>
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              rx="3"
              fill="#895744"
              fillOpacity="0.82"
            >
              <title>{`${point.label}: ${formatPkr(point.value)}`}</title>
            </rect>
            {index % labelStep === 0 || index === data.length - 1 ? (
              <text
                x={x + barWidth / 2}
                y={height - 8}
                textAnchor="middle"
                fontSize="10"
                fill="#716D67"
              >
                {point.label}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

const donutColors = [
  "#895744",
  "#A5765F",
  "#C09B87",
  "#D8C0B1",
  "#E8DCD3",
];

export function CategoryDonut({
  data,
  ariaLabel,
}: Readonly<{
  data: { label: string; share: number }[];
  ariaLabel: string;
}>) {
  const size = 180;
  const radius = 62;
  const strokeWidth = 22;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;

  const lengths = data.map((entry) => (entry.share / 100) * circumference);
  const offsets = lengths.map((_, index) =>
    lengths.slice(0, index).reduce((total, length) => total + length, 0),
  );

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="size-40 shrink-0"
        role="img"
        aria-label={ariaLabel}
      >
        <g transform={`rotate(-90 ${center} ${center})`}>
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#F4F1EA"
            strokeWidth={strokeWidth}
          />
          {data.map((entry, index) => {
            const length = lengths[index];
            const dash = `${length} ${circumference - length}`;

            return (
              <circle
                key={entry.label}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={donutColors[index % donutColors.length]}
                strokeWidth={strokeWidth}
                strokeDasharray={dash}
                strokeDashoffset={-offsets[index]}
              >
                <title>{`${entry.label}: ${entry.share}%`}</title>
              </circle>
            );
          })}
        </g>
        <text
          x={center}
          y={center - 2}
          textAnchor="middle"
          fontSize="11"
          fill="#716D67"
        >
          Sales mix
        </text>
        <text
          x={center}
          y={center + 15}
          textAnchor="middle"
          fontSize="14"
          fontWeight="600"
          fill="#292724"
        >
          100%
        </text>
      </svg>

      <ul className="min-w-0 flex-1 space-y-2.5">
        {data.map((entry, index) => (
          <li
            key={entry.label}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <span className="flex min-w-0 items-center gap-2 text-text-secondary">
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-sm"
                style={{ backgroundColor: donutColors[index % donutColors.length] }}
              />
              <span className="truncate">{entry.label}</span>
            </span>
            <span className="tabular-nums font-medium text-ink">
              {entry.share}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
