import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * - /internal/* : HTTP Basic Auth when FUNNEL_INTERNAL_* env is set
 * - /embed/* tool iframes: allow framing from any origin
 * - other matched routes: block cross-origin framing
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/embed/") && pathname !== "/embed") {
    const response = NextResponse.next();
    response.headers.set("Content-Security-Policy", "frame-ancestors *");
    response.headers.delete("X-Frame-Options");
    return response;
  }

  if (pathname.startsWith("/internal")) {
    return protectInternal(request);
  }

  const response = NextResponse.next();
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("Content-Security-Policy", "frame-ancestors 'self'");
  return response;
}

function protectInternal(request: NextRequest) {
  const user = process.env.FUNNEL_INTERNAL_USER;
  const pass = process.env.FUNNEL_INTERNAL_PASSWORD;

  if (!user || !pass) {
    if (process.env.NODE_ENV === "development") {
      return NextResponse.next();
    }
    return new NextResponse(
      "Internal routes require FUNNEL_INTERNAL_USER and FUNNEL_INTERNAL_PASSWORD in project env.",
      { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } },
    );
  }

  const auth = request.headers.get("authorization");
  if (!auth?.startsWith("Basic ")) {
    return basicChallenge();
  }

  let decoded: string;
  try {
    decoded = atob(auth.slice(6));
  } catch {
    return basicChallenge();
  }

  const colon = decoded.indexOf(":");
  const u = colon === -1 ? decoded : decoded.slice(0, colon);
  const p = colon === -1 ? "" : decoded.slice(colon + 1);

  if (u !== user || p !== pass) {
    return basicChallenge();
  }

  return NextResponse.next();
}

function basicChallenge() {
  return new NextResponse("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="GlowGuide Internal"',
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

export const config = {
  matcher: [
    "/internal/:path*",
    "/embed/:path*",
    /*
     * Apply SAMEORIGIN framing policy to HTML document routes.
     * Skip Next internals and static asset-looking paths.
     */
    "/((?!_next/static|_next/image|favicon.ico|icon\\.svg|pins/|.*\\..*).*)",
  ],
};
