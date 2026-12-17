/** Signed session cookie. The value is `<user>.<expiry>.<signature>`, so it cannot be edited without the secret. */
import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "session";
export const SESSION_DAYS = 7;

// Set SESSION_SECRET in production. The fallback only keeps local runs and the demo working.
const secret = () => process.env.SESSION_SECRET ?? "creators-app-local-demo-secret";
const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

export function createToken(user: string, now = Date.now()): string {
  const payload = `${Buffer.from(user).toString("base64url")}.${now + SESSION_DAYS * 86_400_000}`;
  return `${payload}.${sign(payload)}`;
}

/** Returns the signed-in user, or null when the token is missing, edited or expired. */
export function readToken(token: string | undefined, now = Date.now()): string | null {
  const parts = token?.split(".") ?? [];
  if (parts.length !== 3) return null;
  const [user, expires, signature] = parts;
  const expected = Buffer.from(sign(`${user}.${expires}`));
  const given = Buffer.from(signature);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  if (!(Number(expires) > now)) return null;
  return Buffer.from(user, "base64url").toString();
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_DAYS * 86_400,
} as const;

/** The signed-in user for an API request, or null. Each route checks this itself; the proxy check is only a redirect. */
export const requestUser = (request: { cookies: { get(name: string): { value: string } | undefined } }) =>
  readToken(request.cookies.get(SESSION_COOKIE)?.value);

export const unauthorized = () => Response.json({ error: "Please log in again." }, { status: 401 });
