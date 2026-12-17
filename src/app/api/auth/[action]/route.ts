import { actions } from "@/server/auth";

export async function POST(request: Request, { params }: RouteContext<"/api/auth/[action]">) {
  const { action } = await params;
  if (!Object.hasOwn(actions, action)) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  const body: unknown = await request.json().catch(() => null);
  const result = actions[action](body);
  return Response.json(result.body, { status: result.status });
}
