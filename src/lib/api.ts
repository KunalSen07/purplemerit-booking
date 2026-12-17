export class ApiError extends Error {
  constructor(message: string, readonly data: Record<string, unknown> = {}) {
    super(message);
  }
}

/** POST JSON and return the body. Throws ApiError with the server's message. */
export async function postJson<T>(url: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new ApiError("Check your connection and try again.");
  }
  const data = (await res.json().catch(() => null)) as (T & { error?: string }) | null;
  if (!res.ok || data === null) {
    throw new ApiError(data?.error ?? "Something went wrong. Try again.", { ...data });
  }
  return data;
}
