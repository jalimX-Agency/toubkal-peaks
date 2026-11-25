import { NextResponse, type NextRequest } from "next/server";

/**
 * The team admin only. Locale routing (English without prefix, /en/... redirected) lives in next.config.ts as static
 * redirects and rewrites, so a public page view runs no function on the free plan.
 *
 * Team admin (not translated, never indexed): no session cookie, straight to sign-in.
 * The API still checks the token itself; this only saves a round trip.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname !== "/admin/login" && !request.cookies.has("tp_admin")) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = pathname === "/admin" ? "" : `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  }
  const forwarded = new Headers(request.headers);
  forwarded.set("x-admin-path", pathname);
  const res = NextResponse.next({ request: { headers: forwarded } });
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
