// Minimal Supabase REST (PostgREST) client using the service role key.
// Server-only: this key bypasses Row Level Security, so it must never reach
// the client. Used by proxy.ts (edge) and the /admin dashboard (Node.js).
// No @supabase/supabase-js dependency needed for these simple calls.

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

function headers(extra?: Record<string, string>) {
  return {
    apikey: SERVICE_ROLE_KEY!,
    Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

/** Fire-and-forget insert. Never throws — a logging failure must not break the site. */
export async function supabaseInsert(table: string, row: Record<string, unknown>) {
  if (!SUPABASE_URL || !SERVICE_ROLE_KEY) return;

  try {
    await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: "POST",
      headers: headers({ Prefer: "return=minimal" }),
      body: JSON.stringify(row),
    });
  } catch (err) {
    console.error(`[supabase] insert into ${table} failed:`, err);
  }
}

/** Query a table or view. Returns [] on any failure so the dashboard degrades gracefully. */
export async function supabaseSelect<T>(table: string, query: string): Promise<T[]> {
  if (!SUPABASE_URL || !SERVICE_ROLE_KEY) return [];

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
      headers: headers(),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`[supabase] select from ${table} failed:`, res.status, await res.text());
      return [];
    }
    return (await res.json()) as T[];
  } catch (err) {
    console.error(`[supabase] select from ${table} failed:`, err);
    return [];
  }
}

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SERVICE_ROLE_KEY);
}
