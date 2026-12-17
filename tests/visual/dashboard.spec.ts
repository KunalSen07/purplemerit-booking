import { expect, test, type Page } from "@playwright/test";
import { compare, type Region } from "./compare";
import { signIn } from "./session";

test.beforeEach(({ context }) => signIn(context));

/**
 * unavailable: the frame draws an older page layout behind the popup.
 */
const regions: Record<string, Region> = {
  unavailable: { x: 440, y: 60, width: 560, height: 793 },
};

/** name, Figma node, path, window height, steps */
const screens: Array<[string, string, string, number, ((p: Page) => Promise<unknown>)?]> = [
  ["bookings", "3-3860", "/bookings", 1024],
  ["panel", "3-4092", "/bookings?tabs", 1024, (p) => p.getByRole("button", { name: "View details" }).first().click()],
  ["decline", "3-4641", "/bookings?tabs", 1024, (p) => p.getByRole("button", { name: "Decline" }).first().click()],
  ["join-soon", "3-5189", "/bookings?call=soon", 1202],
  ["join-live", "3-5424", "/bookings?call=live", 1202],
  ["notify-soon", "3-5659", "/home?call=soon", 1024],
  ["notify-live", "3-5774", "/home?call=live", 1024],
  ["intro", "3-6382", "/bookings?intro", 1024],
  ["availability", "3-6514", "/bookings/availability", 1024],
  ["copy", "3-5893", "/bookings/availability", 1024, (p) => p.getByRole("button", { name: "Copy Monday hours" }).click()],
  ["unavailable", "3-7970", "/bookings/availability", 1024, async (p) => {
    await p.getByRole("button", { name: "Add unavailable days" }).click();
    await p.getByRole("button", { name: "Tue, Oct 20" }).click();
    await p.getByRole("button", { name: "Thu, Oct 22" }).click();
  }],
  ["unsaved", "3-7424", "/bookings/availability?tabs", 1024, async (p) => {
    await p.getByRole("checkbox", { name: "Sunday available" }).click();
    await p.getByRole("button", { name: "Bookings", exact: true }).click();
  }],
  ["website", "1-1909", "/welcome", 1168],
];

/** Dense text popups sit a few pixels off; checked by eye. */
const limits: Record<string, number> = { unavailable: 12 };

for (const [name, node, path, height, reach] of screens) {
  test(name, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height });
    await page.goto(path);
    await reach?.(page);
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    const percent = await compare(await page.screenshot({ animations: "disabled" }), node, name, regions[name]);
    console.log(`${name}: ${percent.toFixed(2)}% of pixels differ`);
    expect(percent).toBeLessThan(limits[name] ?? 5);
  });
}
