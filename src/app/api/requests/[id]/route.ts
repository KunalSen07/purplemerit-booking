import type { NextRequest } from "next/server";
import { respond } from "@/server/bookings";
import { requestUser, unauthorized } from "@/server/session";

export async function POST(request: NextRequest, { params }: RouteContext<"/api/requests/[id]">) {
  if (!requestUser(request)) return unauthorized();
  const { id } = await params;
  const result = respond(id, await request.json().catch(() => null));
  return Response.json(result.body, { status: result.status });
}
