import { expect, test } from "@playwright/test";

test("the landing page is public and its sign-in actions open /login", async ({ page }) => {
  for (const name of ["Sign In", "Join as a Creator", "Get Started"]) {
    await page.goto("/");
    await page.getByRole("link", { name }).click();
    await expect(page).toHaveURL("/login");
  }
});

test("protected pages need a sign-in and return to the page that was asked for", async ({ page }) => {
  await page.goto("/bookings?intro");
  // Next writes the bare "?intro" flag as "?intro=", which the page reads the same way.
  await expect(page).toHaveURL(/\/login\?next=%2Fbookings%3Fintro/);

  await page.getByRole("textbox", { name: "Email" }).fill("aanya@example.com");
  await page.getByRole("button", { name: "Continue with Email" }).click();
  await page.getByLabel("Enter your password").fill("Creator@123");
  await page.getByRole("button", { name: "Log In" }).click();
  await expect(page).toHaveURL(/\/bookings\?intro/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  // Signed in: the sign-in page is skipped.
  await page.goto("/login");
  await expect(page).toHaveURL("/home");

  await page.getByRole("button", { name: /Karina Dang/ }).click();
  await page.getByRole("menuitem", { name: "Log out" }).click();
  await expect(page).toHaveURL("/");
  await page.goto("/home");
  await expect(page).toHaveURL("/login?next=%2Fhome");
});

test("the data API refuses requests without a session", async ({ request }) => {
  const response = await request.post("/api/requests/priya", { data: { decision: "accept" } });
  expect(response.status()).toBe(401);
});
