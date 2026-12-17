import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { CallState } from "./UpcomingList";

const copy = {
  later: { chip: "Next call", when: "in 2h 15m", button: "Opens at 3:50 PM", tone: "bg-[#2e2d34] text-[#c8c7d0]", hint: "You can join 10 minutes before the call." },
  soon: { chip: "Next call", when: "in 8 min", button: "Join call", tone: "bg-white text-ink", hint: "Check your camera and mic in the lobby before Kabir joins." },
  live: { chip: "Live now", when: "Started 2 min ago", button: "Join now", tone: "bg-[#d94848] text-white", hint: "Kabir is waiting for you." },
};

export function SideColumn({ state, summary, bookingLink }: { state: CallState; summary: boolean; bookingLink: boolean }) {
  const c = copy[state];
  return (
    <div className="flex w-full flex-col gap-4 xl:w-[340px] xl:shrink-0">
      {summary && (
        <>
          <div className="grid grid-cols-2 gap-2.5">
            {[["bell", "Needs your response", "03", "2 from fans · 2 from brands"], ["calendar", "Upcoming this week", "05", "Next: Today, 4:00 PM"]].map(([icon, t, n, h]) => (
              <div key={t} className="rounded-xl border border-line p-3.5 text-xs text-body"><p className="flex gap-1.5"><Icon name={icon} size={12} />{t}</p><p className="my-1 text-2xl font-semibold text-ink">{n}</p><p className="text-[11px] text-faint">{h}</p></div>
            ))}
          </div>
          <div className="rounded-xl border border-line p-4 text-xs text-body">
            <p className="flex gap-1.5"><Icon name="wallet" size={12} />Earned from calls · Oct</p><p className="my-1 text-2xl font-semibold text-ink">₹24,300</p><p className="text-[11px] text-faint">+18% vs September</p>
          </div>
        </>
      )}
      <section aria-label="Next call" className="flex flex-col gap-3.5 rounded-[14px] bg-ink p-5 text-white">
        <div className="flex justify-between">
          <span className="rounded-full bg-[#2e2d34] px-2.5 py-1 text-[11px] leading-[14px] font-medium text-[#c8c7d0]">{c.chip}</span>
          <span className="text-xs font-medium text-[#c8c7d0]">{c.when}</span>
        </div>
        <div className="flex gap-3">
          <Avatar name="Kabir" size={40} tone="bg-[#2e2d34]" />
          <div className="flex flex-col gap-[3px]">
            <p className="text-[15px] leading-5 font-semibold">Kabir Singh</p>
            <p className="text-xs leading-4 text-[#c8c7d0]">Today · 4:00 PM · Video · 30 min</p>
          </div>
        </div>
        <button type="button" disabled={state === "later"} className={cn("h-[33px] cursor-pointer rounded-[10px] text-[13px] font-semibold disabled:cursor-default", c.tone)}>{c.button}</button>
        <p className="text-[11px] leading-[14px] text-faint">{c.hint}</p>
      </section>
      <div className="flex items-center gap-3 rounded-xl border border-line px-4 py-3">
        <Icon name="sparkle" />
        <p className="flex-1 text-[13px] leading-[17px] font-medium text-ink">Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
        <Link href="/bookings" className="flex items-center gap-1 text-[13px] font-semibold text-ink">View all <Icon name="caretright" size={12} /></Link>
      </div>
      {bookingLink && (
        <section className="flex flex-col gap-2.5 rounded-xl border border-line p-4">
          <h2 className="text-sm font-semibold text-ink">Your booking link</h2>
          <p className="text-xs leading-[17px] text-body">One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us who they are when booking.</p>
          <div className="flex items-center gap-2 rounded-[10px] bg-panel p-2 text-[13px] font-medium">
            <Icon name="linksimple" size={14} /><span className="flex-1">creator.link/aisha</span>
            <Button variant="outline" onClick={() => navigator.clipboard?.writeText("https://creator.link/aisha")}>Copy</Button>
          </div>
          <Link href="/bookings?tabs" className="text-xs font-semibold text-ink">↗ Preview booking page</Link>
        </section>
      )}
    </div>
  );
}
