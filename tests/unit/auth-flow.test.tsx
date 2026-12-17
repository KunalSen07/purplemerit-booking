import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthFlow } from "@/features/auth/AuthFlow";
import { actions } from "@/server/auth";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

beforeEach(() => {
  push.mockReset();
  // Route fetch straight to the server rules, so UI and API are tested together.
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    const result = actions[url.split("/").pop()!](JSON.parse(String(init.body)));
    return Response.json(result.body, { status: result.status });
  });
});

async function start(email: string) {
  const user = userEvent.setup();
  render(<AuthFlow />);
  await user.type(screen.getByRole("textbox", { name: "Email" }), email);
  await user.click(screen.getByRole("button", { name: "Continue with Email" }));
  return user;
}

describe("AuthFlow", () => {
  it("shows an error for a bad email", async () => {
    await start("aanya.kapoor");
    expect(await screen.findByRole("alert")).toHaveTextContent("valid email");
  });

  it("logs in an existing user after a wrong try", async () => {
    const user = await start("aanya@example.com");
    const password = await screen.findByLabelText("Enter your password");
    await user.type(password, "wrong");
    await user.click(screen.getByRole("button", { name: "Log In" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Incorrect password");
    await user.clear(password);
    await user.type(password, "Creator@123");
    await user.click(screen.getByRole("button", { name: "Log In" }));
    await vi.waitFor(() => expect(push).toHaveBeenCalledWith("/bookings"));
  });

  it("sends a new user to create a password", async () => {
    const user = await start("new@example.com");
    await user.type(await screen.findByLabelText("Create a password"), "weak123");
    await user.click(screen.getByRole("button", { name: "Create Account" }));
    expect(screen.getByRole("alert")).toHaveTextContent("8+ characters");
  });

  it("verifies a pasted phone code and opens the profile", async () => {
    const user = userEvent.setup();
    render(<AuthFlow />);
    await user.click(screen.getByRole("button", { name: "Use Mobile Number" }));
    await user.type(screen.getByRole("textbox", { name: "Mobile number" }), "+91 98765 43210");
    await user.click(screen.getByRole("button", { name: "Send Code" }));
    await user.click(await screen.findByLabelText("Digit 1"));
    await user.paste("123456");
    await user.click(screen.getByRole("button", { name: "Verify" }));
    expect(await screen.findByRole("heading", { name: "Complete your profile" })).toBeInTheDocument();
  });
});
