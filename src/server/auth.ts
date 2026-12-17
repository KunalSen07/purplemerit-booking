/** Mock account data, kept in server memory: there is no database, so new accounts last until the server restarts. */
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { MESSAGES, isEmail, isPhone, isStrongPassword, isUsername } from "@/features/auth/validation";

export const DEMO = { email: "aanya@example.com", password: "Creator@123", otp: "123456" };
const TAKEN = new Set(["aanya", "admin", "creators"]);

/** Passwords are stored as salted scrypt hashes, never as plain text. */
function hash(password: string, salt = randomBytes(16).toString("hex")) {
  return `${salt}:${scryptSync(password, salt, 32).toString("hex")}`;
}
function matches(password: string, stored: string) {
  const [salt, digest] = stored.split(":");
  return timingSafeEqual(Buffer.from(hash(password, salt).split(":")[1], "hex"), Buffer.from(digest, "hex"));
}
const accounts = new Map([[DEMO.email, hash(DEMO.password)]]);

/** `user` is set when the request signs someone in; the route turns it into a session cookie. */
export type Result = { status: number; body: Record<string, unknown>; user?: string };
const ok = (body: Record<string, unknown> = {}): Result => ({ status: 200, body });
const fail = (status: number, error: string, extra: Record<string, unknown> = {}): Result => ({
  status,
  body: { error, ...extra },
});

const text = (body: unknown, key: string): string => {
  const value = typeof body === "object" && body !== null ? (body as Record<string, unknown>)[key] : undefined;
  return typeof value === "string" ? value.trim() : "";
};

export const actions: Record<string, (body: unknown) => Result> = {
  check(body) {
    const email = text(body, "email").toLowerCase();
    return isEmail(email) ? ok({ exists: accounts.has(email) }) : fail(400, MESSAGES.email);
  },
  login(body) {
    const email = text(body, "email").toLowerCase();
    const stored = accounts.get(email);
    return stored && matches(text(body, "password"), stored) ? { ...ok(), user: email } : fail(401, MESSAGES.wrongPassword);
  },
  signup(body) {
    const email = text(body, "email").toLowerCase();
    const password = text(body, "password");
    if (!isEmail(email)) return fail(400, MESSAGES.email);
    if (!isStrongPassword(password)) return fail(400, MESSAGES.weakPassword);
    if (accounts.has(email)) return fail(409, MESSAGES.accountExists);
    accounts.set(email, hash(password));
    return { ...ok(), user: email };
  },
  reset(body) {
    return isEmail(text(body, "email")) ? ok() : fail(400, MESSAGES.email);
  },
  "otp-send"(body) {
    return isPhone(text(body, "phone")) ? ok() : fail(400, MESSAGES.phone);
  },
  "otp-verify"(body) {
    const phone = text(body, "phone");
    if (!isPhone(phone)) return fail(400, MESSAGES.phone);
    return text(body, "code") === DEMO.otp ? { ...ok(), user: phone } : fail(401, MESSAGES.wrongCode);
  },
  username(body) {
    const name = text(body, "username");
    if (!isUsername(name)) return fail(400, MESSAGES.usernameFormat);
    if (!TAKEN.has(name)) return ok();
    return fail(409, MESSAGES.usernameTaken, { suggestions: [`${name}.kapoor`, `${name}_k`, `its${name}`] });
  },
};
