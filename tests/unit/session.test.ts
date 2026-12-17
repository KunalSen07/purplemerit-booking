// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { POST as auth } from "@/app/api/auth/[action]/route";
import { POST as saveHours } from "@/app/api/availability/route";
import { INITIAL } from "@/features/availability/model";
import { nextPath } from "@/features/auth/nextPath";
import { proxy } from "@/proxy";
import { actions } from "@/server/auth";
import { SESSION_COOKIE, createToken, readToken } from "@/server/session";

const BASE = "http://localhost:3000";
const signedIn = { cookie: `${SESSION_COOKIE}=${createToken("aanya@example.com")}` };
const get = (path: string, headers: Record<string, string> = {}) => new NextRequest(`${BASE}${path}`, { headers });
const post = (path: string, body: unknown, headers: Record<string, string> = {}) =>
  new NextRequest(`${BASE}${path}`, { method: "POST", body: JSON.stringify(body), headers });
const authCall = (action: string, body: unknown) =>
  auth(post(`/api/auth/${action}`, body), { params: Promise.resolve({ action }) });

describe("session token", () => {
  it("reads back the user it was made for", () => {
    expect(readToken(createToken("aanya@example.com"))).toBe("aanya@example.com");
  });
  it("rejects an expired token", () => {
    const old = createToken("aanya@example.com", Date.now() - 8 * 86_400_000);
    expect(readToken(old)).toBeNull();
  });
  it("rejects a missing, malformed or edited token", () => {
    const [, expires, signature] = createToken("aanya@example.com").split(".");
    const forged = `${Buffer.from("admin@example.com").toString("base64url")}.${expires}.${signature}`;
    expect(readToken(undefined)).toBeNull();
    expect(readToken("not-a-token")).toBeNull();
    expect(readToken(forged)).toBeNull();
  });
});

describe("protected pages", () => {
  it("sends a signed-out visitor to sign-in and remembers the page", () => {
    const response = proxy(get("/bookings?call=live"));
    expect(response.status).toBe(307);
    const location = new URL(response.headers.get("location")!);
    expect(location.pathname).toBe("/login");
    expect(location.search).toBe("?next=%2Fbookings%3Fcall%3Dlive");
  });
  it("lets a signed-in visitor through and skips the sign-in page", () => {
    expect(proxy(get("/home", signedIn)).headers.get("location")).toBeNull();
    expect(proxy(get("/login", signedIn)).headers.get("location")).toBe(`${BASE}/home`);
    expect(proxy(get("/login")).headers.get("location")).toBeNull();
  });
  it("treats an edited cookie as signed out", () => {
    expect(proxy(get("/home", { cookie: `${SESSION_COOKIE}=forged.token.value` })).status).toBe(307);
  });
  it("only returns to paths inside the app after sign-in", () => {
    expect(nextPath("?next=%2Fbookings%3Fintro", "/home")).toBe("/bookings?intro");
    expect(nextPath("?next=https://evil.example", "/home")).toBe("/home");
    expect(nextPath("?next=//evil.example", "/home")).toBe("/home");
    expect(nextPath("", "/home")).toBe("/home");
  });
});

describe("auth API", () => {
  it("sets a secure session cookie on sign-in and clears it on log out", async () => {
    const login = await authCall("login", { email: "aanya@example.com", password: "Creator@123" });
    const cookie = login.headers.get("set-cookie") ?? "";
    expect(cookie).toMatch(/^session=/);
    expect(cookie).toMatch(/HttpOnly/i);
    const logout = await authCall("logout", null);
    expect(logout.headers.get("set-cookie")).toMatch(/session=;|Max-Age=0|Expires=Thu, 01 Jan 1970/i);
  });
  it("sets no cookie when the password is wrong", async () => {
    const login = await authCall("login", { email: "aanya@example.com", password: "wrong" });
    expect(login.status).toBe(401);
    expect(login.headers.get("set-cookie")).toBeNull();
  });
  it("remembers a new account so it can sign in again", () => {
    const account = { email: "New.Person@Gmail.com", password: "Strong@123" };
    expect(actions.check({ email: account.email }).body).toEqual({ exists: false });
    expect(actions.signup(account)).toMatchObject({ status: 200, user: "new.person@gmail.com" });
    expect(actions.check({ email: account.email }).body).toEqual({ exists: true });
    expect(actions.signup(account).status).toBe(409);
    expect(actions.login({ ...account, password: "Wrong@123" }).status).toBe(401);
    expect(actions.login(account).status).toBe(200);
  });
  it("signs in by phone only with the phone number and the right code", () => {
    expect(actions["otp-verify"]({ phone: "+91 98765 43210", code: "123456" })).toMatchObject({ status: 200, user: "+91 98765 43210" });
    expect(actions["otp-verify"]({ code: "123456" }).status).toBe(400);
  });
});

describe("data API", () => {
  it("refuses to save hours without a session", async () => {
    expect((await saveHours(post("/api/availability", INITIAL))).status).toBe(401);
    expect((await saveHours(post("/api/availability", INITIAL, signedIn))).status).toBe(200);
  });
});
