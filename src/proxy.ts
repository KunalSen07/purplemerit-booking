import { NextResponse, type NextRequest } from "next/server";
import { requestUser } from "@/server/session";

/**
 * Optimistic check: only reads the signed cookie, so it stays fast.
 * Signed-out visitors go to sign-in and come back afterwards; signed-in visitors skip sign-in.
 * The landing page at / is public and not matched.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const signedIn = Boolean(requestUser(request));

  if (pathname === "/login") {
    return signedIn ? NextResponse.redirect(new URL("/home", request.url)) : NextResponse.next();
  }
  if (signedIn) return NextResponse.next();

  const login = new URL("/login", request.url);
  login.searchParams.set("next", pathname + search);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/login", "/home", "/bookings/:path*", "/welcome"],
};
