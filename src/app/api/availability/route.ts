import type { NextRequest } from "next/server";
import { isValidWeek } from "@/features/availability/model";
import { requestUser, unauthorized } from "@/server/session";

export async function POST(request: NextRequest) {
  if (!requestUser(request)) return unauthorized();
  const body: unknown = await request.json().catch(() => null);
  if (!isValidWeek(body)) return Response.json({ error: "Those hours are not valid." }, { status: 400 });
  return Response.json({ saved: true });
}
