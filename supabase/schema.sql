-- Run this once in the Supabase dashboard: Project -> SQL Editor -> New query -> Run.
-- Safe to re-run: every statement is idempotent.

create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  path text not null,
  country text,
  region text,
  city text,
  referrer text,
  user_agent text,
  visitor_id text,
  is_new_visitor boolean not null default false
);

create index if not exists page_views_created_at_idx on public.page_views (created_at desc);
create index if not exists page_views_country_idx on public.page_views (country);
create index if not exists page_views_visitor_id_idx on public.page_views (visitor_id);

-- RLS is enabled with zero policies, so only the service_role key (used
-- server-side only) can read or write this table. The anon/publishable key
-- gets no access at all, even though it's public.
alter table public.page_views enable row level security;

-- One-row summary: all-time, today, and last-30-day totals.
create or replace view public.page_views_summary
with (security_invoker = on) as
select
  count(*) as total_views,
  count(distinct visitor_id) as total_visitors,
  count(*) filter (where created_at >= now() - interval '1 day') as views_today,
  count(distinct visitor_id) filter (where created_at >= now() - interval '1 day') as visitors_today,
  count(*) filter (where created_at >= now() - interval '30 days') as views_30d,
  count(distinct visitor_id) filter (where created_at >= now() - interval '30 days') as visitors_30d
from public.page_views;

-- Daily views/visitors for the trend chart.
create or replace view public.page_views_daily
with (security_invoker = on) as
select
  date_trunc('day', created_at) as day,
  count(*) as views,
  count(distinct visitor_id) as visitors
from public.page_views
group by 1
order by 1 desc;

-- Views by country for the world breakdown.
create or replace view public.page_views_by_country
with (security_invoker = on) as
select
  coalesce(nullif(country, ''), 'XX') as country,
  count(*) as views,
  count(distinct visitor_id) as visitors
from public.page_views
group by 1
order by views desc;

-- Views by path for the top-pages table.
create or replace view public.page_views_by_path
with (security_invoker = on) as
select
  path,
  count(*) as views,
  count(distinct visitor_id) as visitors
from public.page_views
group by 1
order by views desc;
