import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AvailabilityScreen } from "@/features/availability/AvailabilityScreen";
import { INITIAL, addBlock, copyHours, formatBlock, isValidWeek } from "@/features/availability/model";
import { BookingsScreen } from "@/features/bookings/BookingsScreen";
import { Dashboard } from "@/features/dashboard/Dashboard";
import { HomeScreen } from "@/features/dashboard/HomeScreen";
import { respond } from "@/server/bookings";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
beforeEach(() => {
  push.mockReset();
  vi.stubGlobal("fetch", async () => Response.json({ ok: true }));
});

describe("availability rules", () => {
  it("formats hours like the design", () => {
    expect(formatBlock({ start: 600, end: 780 })).toBe("10:00 AM – 1:00 PM");
    expect(formatBlock({ start: 900, end: 1080 })).toBe("3:00 – 6:00 PM");
  });
  it("rejects overlapping or backwards hours", () => {
    expect(addBlock(INITIAL, 0, { start: 660, end: 720 })).toBe(INITIAL);
    expect(addBlock(INITIAL, 0, { start: 800, end: 800 })).toBe(INITIAL);
    expect(addBlock(INITIAL, 0, { start: 1140, end: 1260 }).days[0].blocks).toHaveLength(3);
  });
  it("copies hours and turns the target day on", () => {
    expect(copyHours(INITIAL, 0, [6]).days[6]).toMatchObject({ on: true, blocks: INITIAL.days[0].blocks });
  });
  it("validates what the server receives", () => {
    expect(isValidWeek(INITIAL)).toBe(true);
    expect(isValidWeek({ days: [] })).toBe(false);
    expect(respond("priya", { decision: "maybe" }).status).toBe(400);
    expect(respond("nobody", { decision: "accept" }).status).toBe(404);
  });
});

describe("Dashboard", () => {
  it("shows the waiting requests and drops one after it is accepted", async () => {
    const user = userEvent.setup();
    const first = render(<Dashboard />);
    const waiting = () => within(screen.getByRole("region", { name: "Requests waiting" }));
    expect(waiting().getByText("Priya Sharma")).toBeInTheDocument();
    first.unmount();
    const bookings = render(<BookingsScreen call="later" intro={false} />);
    await user.click(screen.getAllByRole("button", { name: "Accept" })[0]);
    await screen.findByRole("button", { name: "✓ Accepted" });
    bookings.unmount();
    render(<Dashboard />);
    expect(waiting().queryByText("Priya Sharma")).not.toBeInTheDocument();
    expect(waiting().getByText("Rohan Mehta")).toBeInTheDocument();
  });
});

describe("Call notification", () => {
  it("goes from 'starts soon' to 'call started' when reminded, then dismisses", async () => {
    const user = userEvent.setup();
    render(<HomeScreen call="soon" />);
    expect(screen.getByText("STARTS IN 10 MIN")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Remind me in 5 min" }));
    expect(screen.getByText("● LIVE NOW")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Join now" })).toHaveAttribute("href", "/bookings?call=live");
    await user.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });
});

describe("BookingsScreen", () => {
  it("declines a request and can undo it", async () => {
    const user = userEvent.setup();
    render(<BookingsScreen call="later" intro={false} />);
    await user.click(within(screen.getByRole("article", { name: "Priya Sharma" })).getByRole("button", { name: "Decline" }));
    await user.click(screen.getByRole("button", { name: "Decline request" }));
    expect(await screen.findByRole("status")).toHaveTextContent("refunded ₹1,500");
    expect(screen.queryByRole("article", { name: "Priya Sharma" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Undo" }));
    expect(screen.getByRole("article", { name: "Priya Sharma" })).toBeInTheDocument();
  });
  it("keeps the request and shows an error when the server fails", async () => {
    vi.stubGlobal("fetch", async () => Response.json({ error: "Server is down." }, { status: 500 }));
    const user = userEvent.setup();
    render(<BookingsScreen call="later" intro={false} />);
    await user.click(screen.getAllByRole("button", { name: "Accept" })[0]);
    expect(await screen.findByRole("alert")).toHaveTextContent("Server is down.");
    expect(screen.getAllByRole("button", { name: "Accept" })).toHaveLength(2);
  });
});

describe("AvailabilityScreen", () => {
  it("asks before leaving with unsaved changes, then saves", async () => {
    const user = userEvent.setup();
    render(<AvailabilityScreen tabs={false} />);
    const save = screen.getByRole("button", { name: "Save availability" });
    expect(save).toBeDisabled();
    await user.click(screen.getByRole("checkbox", { name: "Sunday available" }));
    await user.click(screen.getByRole("button", { name: "Bookings" }));
    expect(push).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Save and leave" }));
    await vi.waitFor(() => expect(push).toHaveBeenCalledWith("/bookings"));
  });
  it("warns about booked calls inside unavailable days", async () => {
    const user = userEvent.setup();
    render(<AvailabilityScreen tabs={false} />);
    await user.click(screen.getByRole("button", { name: "Add unavailable days" }));
    await user.click(screen.getByRole("button", { name: "Tue, Oct 20" }));
    await user.click(screen.getByRole("button", { name: "Thu, Oct 22" }));
    expect(screen.getByText(/2 booked calls fall/)).toBeInTheDocument();
  });
});
