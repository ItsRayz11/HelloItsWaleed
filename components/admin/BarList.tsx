// Horizontal magnitude bars — single sequential hue (the site's accent), a
// direct value label at the tip, no legend needed for a single series.
export function BarList({
  rows,
  emptyLabel = "No data yet",
}: {
  rows: { key: string; label: string; value: number; sublabel?: string }[];
  emptyLabel?: string;
}) {
  if (rows.length === 0) {
    return <p className="text-sm text-muted">{emptyLabel}</p>;
  }

  const max = Math.max(...rows.map((r) => r.value), 1);

  return (
    <ul className="flex flex-col gap-2">
      {rows.map((row) => (
        <li key={row.key} className="flex items-center gap-3">
          <span className="w-28 shrink-0 truncate text-sm text-ink" title={row.label}>
            {row.label}
          </span>
          <span className="h-4 flex-1 rounded-r-full bg-border/60">
            <span
              className="block h-4 rounded-r-full bg-accent"
              style={{ width: `${Math.max((row.value / max) * 100, 3)}%` }}
            />
          </span>
          <span className="w-14 shrink-0 text-right text-sm tabular-nums text-ink-secondary">
            {row.value.toLocaleString("en-US")}
          </span>
        </li>
      ))}
    </ul>
  );
}
