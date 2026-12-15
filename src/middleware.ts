import { NextResponse, type NextRequest } from "next/server";

/**
 * Canonical host is the apex: send www.sapastay.ai.id to sapastay.ai.id (301).
 *
 * The target is built as a plain string on purpose. `req.nextUrl` carries the
 * container port behind the proxy (Coolify forwards to :3000), so cloning it and
 * setting only `host` leaked ":3000" into Location and the redirect went nowhere.
 */
export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase();
  if (host.startsWith("www.sapastay.ai.id")) {
    const { pathname, search } = req.nextUrl;
    return NextResponse.redirect(
      `https://sapastay.ai.id${pathname}${search}`,
      301,
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
