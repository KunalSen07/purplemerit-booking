import { expect, test, type Page } from "@playwright/test";
import { compare } from "./compare";

const email = async (page: Page, value: string) => {
  await page.getByRole("textbox", { name: "Email" }).fill(value);
  await page.getByRole("button", { name: "Continue with Email" }).click();
};

/** name, Figma node id, how to reach the screen */
const screens: Array<[string, string, (page: Page) => Promise<unknown>]> = [
  ["sign-in", "1-1527", async () => {}],
  ["sign-in-error", "1-2686", (p) => email(p, "aanya.kapoor")],
  ["phone", "1-1647", (p) => p.getByRole("button", { name: "Use Mobile Number" }).click()],
  ["password", "1-1550", (p) => email(p, "aanya@example.com")],
  ["new-password", "1-1567", (p) => email(p, "new.creator@example.com")],
  ["reset", "1-2561", async (p) => {
    await email(p, "aanya@example.com");
    await p.getByRole("button", { name: "Forgot password?" }).click();
  }],
  ["otp", "1-1628", async (p) => {
    await p.getByRole("button", { name: "Use Mobile Number" }).click();
    await p.getByRole("textbox", { name: "Mobile number" }).fill("+91 98765 43210");
    await p.getByRole("button", { name: "Send Code" }).click();
  }],
  ["profile", "1-1583", async (p) => {
    // Signing up remembers the account, so use an email no other test uses.
    await email(p, `profile.${Date.now()}@example.com`);
    await p.getByLabel("Create a password", { exact: true }).fill("Creator@123");
    await p.getByRole("button", { name: "Create Account" }).click();
  }],
];

for (const [name, node, reach] of screens) {
  test(name, async ({ page }) => {
    await page.goto("/login");
    await reach(page);
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    const percent = await compare(await page.screenshot({ animations: "disabled" }), node, name);
    console.log(`${name}: ${percent.toFixed(2)}% of pixels differ`);
    expect(percent).toBeLessThan(2);
  });
}

test("landing", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1396 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const percent = await compare(await page.screenshot({ animations: "disabled" }), "1-1604", "landing");
  console.log(`landing: ${percent.toFixed(2)}% of pixels differ`);
  expect(percent).toBeLessThan(2);
});
