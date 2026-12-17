import type { BrowserContext } from "@playwright/test";
import { SESSION_COOKIE, createToken } from "../../src/server/session";

/** App pages are protected, so their screenshot tests start signed in as the demo user. */
export const signIn = (context: BrowserContext) =>
  context.addCookies([{ name: SESSION_COOKIE, value: createToken("aanya@example.com"), url: "http://localhost:3100" }]);
