import { NextResponse, after } from "next/server";
import type { NextRequest } from "next/server";
import { supabaseInsert } from "@/lib/supabase-rest";

// Next.js 16 renamed Middleware to Proxy — same file convention, same purpose.
export const config = {
  matcher: ["/((?!api/|_next/|favicon.ico|robots.txt|sitemap.xml|.*\\.[\\w]+$).*)"],
};

const VISITOR_COOKIE = "vid";
const ONE_YEAR = 60 * 60 * 24 * 365;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin")) {
    return requireBasicAuth(request);
  }

  return trackPageview(request);
}

function requireBasicAuth(request: NextRequest) {
  const user = process.env.ADMIN_USERNAME;
  const pass = process.env.ADMIN_PASSWORD;

  // If credentials aren't configured, fail closed rather than leaving /admin open.
  if (!user || !pass) {
    return new NextResponse("Admin panel is not configured.", { status: 503 });
  }

  const authHeader = request.headers.get("authorization");
  if (authHeader?.startsWith("Basic ")) {
    const decoded = atob(authHeader.slice(6));
    const separatorIndex = decoded.indexOf(":");
    const suppliedUser = decoded.slice(0, separatorIndex);
    const suppliedPass = decoded.slice(separatorIndex + 1);
    if (suppliedUser === user && suppliedPass === pass) {
      return NextResponse.next();
    }
  }

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Admin", charset="UTF-8"' },
  });
}

function trackPageview(request: NextRequest) {
  const response = NextResponse.next();

  const existingVisitorId = request.cookies.get(VISITOR_COOKIE)?.value;
  const visitorId = existingVisitorId ?? crypto.randomUUID();

  if (!existingVisitorId) {
    response.cookies.set(VISITOR_COOKIE, visitorId, {
      maxAge: ONE_YEAR,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  }

  const path = request.nextUrl.pathname;
  const country = request.headers.get("x-vercel-ip-country") || "XX";
  const region = request.headers.get("x-vercel-ip-country-region") || null;
  const city = request.headers.get("x-vercel-ip-city");

  after(() =>
    supabaseInsert("page_views", {
      path,
      country,
      region,
      city: city ? decodeURIComponent(city) : null,
      referrer: request.headers.get("referer") || null,
      user_agent: request.headers.get("user-agent") || null,
      visitor_id: visitorId,
      is_new_visitor: !existingVisitorId,
    })
  );

  return response;
}
