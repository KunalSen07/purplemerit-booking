import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { Upcoming } from "@/server/bookings";

export type CallState = "later" | "soon" | "live";

export function UpcomingList({ calls, state, onCancelAll }: { calls: Upcoming[]; state: CallState; onCancelAll: () => void }) {
  const [menu, setMenu] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  if (calls.length === 0) return <p className="rounded-[14px] border border-line p-5 text-sm text-body">No upcoming calls.</p>;

  return (
    <>
    <ul className="divide-y divide-line rounded-[14px] border border-line">
      {calls.map((c, i) => {
        const next = i === 0 && c.day === "TODAY";
        return (
          <li key={c.id} className="flex min-h-[86px] items-center gap-4 px-5 py-4">
            <div className={cn("flex size-[54px] shrink-0 flex-col items-center justify-center rounded-[10px]", next ? "bg-ink text-white" : "bg-panel")}>
              <span className={cn("text-[10px] leading-[13px] font-semibold", next ? "text-white" : "text-faint")}>{c.day}</span>
              <span className="text-lg leading-6 font-semibold">{c.date}</span>
            </div>
            <Avatar name={c.name} size={24} src={`/images/avatars/${c.id}.png`} className="mt-1.5 self-start" />
            <div className="-ml-2 flex flex-1 flex-col gap-[3px]">
              <p className="text-sm leading-[18px] font-semibold text-ink">{c.name}</p>
              <p className="flex items-center gap-1.5 text-[13px] leading-[17px] text-body">
                <Icon name={c.kind === "Video" ? "videocamera" : "phone"} size={12} />
                {c.time} · {c.kind} · {c.minutes} min · {c.price}
              </p>
              {open === c.id && <p className="text-xs text-faint">Booked and paid. You can join 10 minutes before the call.</p>}
            </div>
            {next ? (
              <>
                <span className={cn("flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium", state === "soon" && "bg-[#e8f7ee] text-[#1a9e58]", state === "live" && "bg-[#fdecec] text-[#d94848]")}>
                  {state === "live" ? "● Live" : <><Icon name="clock" size={12} />{state === "soon" ? "Starts in 8 min" : "Starts in 2h 15m"}</>}
                </span>
                {state !== "later" && <Button variant={state === "live" ? "danger" : "dark"}><Icon name="videocamera" size={14} className="invert" />{state === "live" ? "Join now" : "Join"}</Button>}
              </>
            ) : (
              <Button variant="outline" onClick={() => setOpen(open === c.id ? null : c.id)} aria-expanded={open === c.id}>Details</Button>
            )}
            <button type="button" aria-label={`More options for ${c.name}`} aria-expanded={menu === c.id} onClick={() => setMenu(menu === c.id ? null : c.id)} className="size-[34px] cursor-pointer rounded-lg">⋯</button>
          </li>
        );
      })}
    </ul>
      {menu && (
        <div role="menu" className="mt-6 self-center rounded-xl bg-[#e5484d] p-1.5">
          <button type="button" role="menuitem" onClick={() => { setMenu(null); onCancelAll(); }} className="w-[186px] cursor-pointer rounded-lg px-2.5 py-2 text-[13px] font-medium text-white">
            Cancel all upcoming calls
          </button>
        </div>
      )}
    </>
  );
}
