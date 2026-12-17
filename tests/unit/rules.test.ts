import { describe, expect, it } from "vitest";
import { flowReducer, initialStep } from "@/features/auth/flow";
import { isEmail, isPhone, isStrongPassword, photoError } from "@/features/auth/validation";
import { DEMO, actions } from "@/server/auth";

describe("validation", () => {
  it("checks email, phone and password", () => {
    expect(isEmail("aanya@example.com")).toBe(true);
    expect(isEmail("aanya.kapoor")).toBe(false);
    expect(isPhone("+91 98765 43210")).toBe(true);
    expect(isPhone("12ab")).toBe(false);
    expect(isStrongPassword("Creator@123")).toBe(true);
    expect(isStrongPassword("weak123")).toBe(false);
  });
  it("rejects a large or wrong-type photo", () => {
    expect(photoError({ type: "image/png", size: 10 })).toBeNull();
    expect(photoError({ type: "image/gif", size: 10 })).toMatch(/too large/);
    expect(photoError({ type: "image/png", size: 6 * 1024 * 1024 })).toMatch(/too large/);
  });
});

describe("auth actions", () => {
  it("signs in only with the right password", () => {
    expect(actions.login(DEMO).status).toBe(200);
    expect(actions.login({ ...DEMO, password: "nope" }).status).toBe(401);
  });
  it("survives a bad body", () => {
    for (const action of Object.values(actions)) expect(action(null).status).toBeGreaterThanOrEqual(400);
  });
  it("suggests usernames when taken", () => {
    expect(actions.username({ username: "aanya" })).toMatchObject({ status: 409, body: { suggestions: expect.any(Array) } });
    expect(actions.username({ username: "new.name" }).status).toBe(200);
  });
});

describe("flow", () => {
  it("goes to password, reset and back", () => {
    const password = flowReducer(initialStep, { type: "email", email: "a@b.co", exists: true });
    const reset = flowReducer(password, { type: "forgot" });
    expect(reset).toEqual({ name: "reset", email: "a@b.co" });
    expect(flowReducer(reset, { type: "back" })).toEqual(password);
  });
  it("ignores actions that do not fit the step", () => {
    expect(flowReducer(initialStep, { type: "forgot" })).toBe(initialStep);
  });
});
