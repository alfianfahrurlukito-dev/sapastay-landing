import { NextResponse, type NextRequest } from "next/server";

/**
 * Host and legacy-locale redirects.
 *
 * Canonical host is the apex: send www.sapastay.ai.id to sapastay.ai.id (301).
 * The target is built as a plain string on purpose. `req.nextUrl` carries the
 * container port behind the proxy (Coolify forwards to :3000), so cloning it and
 * setting only `host` leaked ":3000" into Location and the redirect went nowhere.
 *
 * The old "/id" URL also 301s to "/" (Indonesian is now the primary page at the
 * root and English lives under "/en"). "/id" was submitted to Search Console and
 * Bing, so it must redirect permanently instead of disappearing.
 */
export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase();
  const { pathname, search } = req.nextUrl;

  if (host.startsWith("www.sapastay.ai.id")) {
    return NextResponse.redirect(
      `https://sapastay.ai.id${pathname}${search}`,
      301,
    );
  }

  if (pathname === "/id" || pathname.startsWith("/id/")) {
    const rest = pathname.slice("/id".length); // "" or "/…"
    return NextResponse.redirect(
      `https://sapastay.ai.id/${rest.replace(/^\//, "")}${search}`,
      301,
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
