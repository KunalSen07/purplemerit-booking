/** Mock account data. There is no database: this is a frontend assignment. */
import { MESSAGES, isEmail, isPhone, isStrongPassword, isUsername } from "@/features/auth/validation";

export const DEMO = { email: "aanya@example.com", password: "Creator@123", otp: "123456" };
const TAKEN = new Set(["aanya", "admin", "creators"]);

export type Result = { status: number; body: Record<string, unknown> };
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
    return isEmail(email) ? ok({ exists: email === DEMO.email }) : fail(400, MESSAGES.email);
  },
  login(body) {
    const match = text(body, "email").toLowerCase() === DEMO.email && text(body, "password") === DEMO.password;
    return match ? ok() : fail(401, MESSAGES.wrongPassword);
  },
  signup(body) {
    if (!isEmail(text(body, "email"))) return fail(400, MESSAGES.email);
    return isStrongPassword(text(body, "password")) ? ok() : fail(400, MESSAGES.weakPassword);
  },
  reset(body) {
    return isEmail(text(body, "email")) ? ok() : fail(400, MESSAGES.email);
  },
  "otp-send"(body) {
    return isPhone(text(body, "phone")) ? ok() : fail(400, MESSAGES.phone);
  },
  "otp-verify"(body) {
    return text(body, "code") === DEMO.otp ? ok() : fail(401, MESSAGES.wrongCode);
  },
  username(body) {
    const name = text(body, "username");
    if (!isUsername(name)) return fail(400, MESSAGES.usernameFormat);
    if (!TAKEN.has(name)) return ok();
    return fail(409, MESSAGES.usernameTaken, { suggestions: [`${name}.kapoor`, `${name}_k`, `its${name}`] });
  },
};
