import { supabaseSelect, isSupabaseConfigured } from "@/lib/supabase-rest";
import { countryFlag, countryName } from "@/lib/countries";
import { StatCard } from "@/components/admin/StatCard";
import { BarList } from "@/components/admin/BarList";
import { DailyBarChart } from "@/components/admin/DailyBarChart";

export const dynamic = "force-dynamic";

type Summary = {
  total_views: number;
  total_visitors: number;
  views_today: number;
  visitors_today: number;
  views_30d: number;
  visitors_30d: number;
};

type DailyRow = { day: string; views: number; visitors: number };
type CountryRow = { country: string; views: number; visitors: number };
type PathRow = { path: string; views: number; visitors: number };
type RecentRow = {
  created_at: string;
  path: string;
  country: string | null;
  referrer: string | null;
};

export default async function AdminAnalyticsPage() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="rounded-2xl border border-border-strong bg-surface p-6 text-sm text-ink-secondary">
        Analytics isn&apos;t configured yet — set{" "}
        <code className="rounded bg-border px-1 py-0.5 text-xs">SUPABASE_URL</code> and{" "}
        <code className="rounded bg-border px-1 py-0.5 text-xs">SUPABASE_SERVICE_ROLE_KEY</code>{" "}
        in your environment, then run <code className="rounded bg-border px-1 py-0.5 text-xs">supabase/schema.sql</code>{" "}
        in the Supabase SQL editor.
      </div>
    );
  }

  const [summaryRows, dailyDesc, countries, paths, recent] = await Promise.all([
    supabaseSelect<Summary>("page_views_summary", "select=*"),
    supabaseSelect<DailyRow>("page_views_daily", "select=day,views,visitors&order=day.desc&limit=30"),
    supabaseSelect<CountryRow>("page_views_by_country", "select=*&order=views.desc&limit=10"),
    supabaseSelect<PathRow>("page_views_by_path", "select=*&order=views.desc&limit=10"),
    supabaseSelect<RecentRow>(
      "page_views",
      "select=created_at,path,country,referrer&order=created_at.desc&limit=20"
    ),
  ]);

  const summary = summaryRows[0];
  const daily = [...dailyDesc].reverse();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl font-semibold text-ink">Analytics</h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Visitors to helloitswaleed.com — who&apos;s stopping by and from where.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Total views" value={summary?.total_views ?? 0} />
        <StatCard label="Unique visitors" value={summary?.total_visitors ?? 0} />
        <StatCard
          label="Today"
          value={summary?.views_today ?? 0}
          sublabel={`${(summary?.visitors_today ?? 0).toLocaleString("en-US")} visitors`}
        />
        <StatCard
          label="Last 30 days"
          value={summary?.views_30d ?? 0}
          sublabel={`${(summary?.visitors_30d ?? 0).toLocaleString("en-US")} visitors`}
        />
      </div>

      <section className="rounded-2xl border border-border bg-surface p-5">
        <h2 className="text-sm font-medium text-ink">Views, last 30 days</h2>
        <div className="mt-4">
          <DailyBarChart data={daily} />
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-border bg-surface p-5">
          <h2 className="text-sm font-medium text-ink">Top countries</h2>
          <div className="mt-4">
            <BarList
              rows={countries.map((c) => ({
                key: c.country,
                label: `${countryFlag(c.country)} ${countryName(c.country)}`,
                value: c.views,
              }))}
            />
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-surface p-5">
          <h2 className="text-sm font-medium text-ink">Top pages</h2>
          <div className="mt-4">
            <BarList
              rows={paths.map((p) => ({
                key: p.path,
                label: p.path === "/" ? "Home" : p.path,
                value: p.views,
              }))}
            />
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-border bg-surface p-5">
        <h2 className="text-sm font-medium text-ink">Recent visits</h2>
        {recent.length === 0 ? (
          <p className="mt-4 text-sm text-muted">No visits logged yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wide text-muted">
                  <th className="pb-2 pr-4 font-medium">Time</th>
                  <th className="pb-2 pr-4 font-medium">Page</th>
                  <th className="pb-2 pr-4 font-medium">Country</th>
                  <th className="pb-2 font-medium">Referrer</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((r, i) => (
                  <tr key={i} className="border-b border-border/60 last:border-0">
                    <td className="py-2 pr-4 tabular-nums text-ink-secondary">
                      {new Date(r.created_at).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="py-2 pr-4 text-ink">{r.path}</td>
                    <td className="py-2 pr-4 text-ink-secondary">
                      {countryFlag(r.country)} {countryName(r.country)}
                    </td>
                    <td className="max-w-[220px] truncate py-2 text-muted">
                      {r.referrer || "Direct"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
