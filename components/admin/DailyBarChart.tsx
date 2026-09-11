"use client";

import { useId, useState } from "react";

type DayPoint = { day: string; views: number };

// Single-series column chart — sequential accent hue, per-bar hover tooltip,
// no legend (one series, the title already says what's plotted).
export function DailyBarChart({ data }: { data: DayPoint[] }) {
  const gradientId = useId();
  const [hovered, setHovered] = useState<number | null>(null);

  if (data.length === 0) {
    return <p className="text-sm text-muted">No visits logged yet.</p>;
  }

  const max = Math.max(...data.map((d) => d.views), 1);
  const width = 720;
  const height = 160;
  const gap = 3;
  const barWidth = Math.min((width - gap * (data.length - 1)) / data.length, 24);
  const usedWidth = barWidth * data.length + gap * (data.length - 1);
  const startX = (width - usedWidth) / 2;

  const active = hovered !== null ? data[hovered] : null;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-40 w-full overflow-visible"
        role="img"
        aria-label="Page views per day, last 30 days"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a9822f" />
            <stop offset="100%" stopColor="#c9a24f" />
          </linearGradient>
        </defs>
        <line x1={0} y1={height} x2={width} y2={height} stroke="#e7e7ea" strokeWidth={1} />
        {data.map((d, i) => {
          const barHeight = (d.views / max) * (height - 8);
          const x = startX + i * (barWidth + gap);
          const y = height - barHeight;
          const isHovered = hovered === i;
          return (
            <rect
              key={d.day}
              x={x}
              y={barHeight === 0 ? height - 2 : y}
              width={barWidth}
              height={barHeight === 0 ? 2 : barHeight}
              rx={4}
              fill={isHovered ? "#7d611f" : `url(#${gradientId})`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            />
          );
        })}
      </svg>
      {active && hovered !== null && (
        <div
          className="pointer-events-none absolute top-0 -translate-x-1/2 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs shadow-md"
          style={{
            left: `${((startX + hovered * (barWidth + gap) + barWidth / 2) / width) * 100}%`,
          }}
        >
          <div className="font-medium text-ink">
            {new Date(active.day).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </div>
          <div className="text-ink-secondary">{active.views.toLocaleString("en-US")} views</div>
        </div>
      )}
    </div>
  );
}
