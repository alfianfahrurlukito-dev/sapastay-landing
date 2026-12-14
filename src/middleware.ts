import { NextResponse, type NextRequest } from "next/server";

/** Canonical host is the apex: send www.sapastay.ai.id to sapastay.ai.id (301). */
export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  if (host.startsWith("www.sapastay.ai.id")) {
    const url = req.nextUrl.clone();
    url.protocol = "https:";
    url.host = "sapastay.ai.id";
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
