import { NextResponse, type NextRequest } from "next/server";
import { actions } from "@/server/auth";
import { SESSION_COOKIE, cookieOptions, createToken } from "@/server/session";

export async function POST(request: NextRequest, { params }: RouteContext<"/api/auth/[action]">) {
  const { action } = await params;
  if (action === "logout") {
    const response = NextResponse.json({ ok: true });
    response.cookies.delete(SESSION_COOKIE);
    return response;
  }
  if (!Object.hasOwn(actions, action)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const body: unknown = await request.json().catch(() => null);
  const result = actions[action](body);
  const response = NextResponse.json(result.body, { status: result.status });
  if (result.user) response.cookies.set(SESSION_COOKIE, createToken(result.user), cookieOptions);
  return response;
}
