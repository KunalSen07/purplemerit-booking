"use client";
import Link from "next/link";
import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Sidebar } from "./Sidebar";

const Line = ({ w }: { w: number }) => <span className="block h-2 rounded bg-line" style={{ width: `${w}%` }} />;

/** Placeholder dashboard from the design; it exists to show the call notifications on any page. */
export function HomeScreen({ call }: { call: "soon" | "live" }) {
  const [open, setOpen] = useState(true);
  // In the design, "Remind me in 5 min" leads to the call-started notification.
  const [stage, setStage] = useState(call);
  const live = stage === "live";
  return (
    <div className="flex min-h-dvh">
      <Sidebar active="Bookings" />
      <main className="min-w-0 flex-1 px-10 pt-8">
        <h1 className="text-2xl font-semibold text-ink">Good afternoon, Aanya</h1>
        <p className="mt-6 text-sm leading-[18px] text-body">Here&rsquo;s what&rsquo;s happening with your page today.</p>
        <div aria-hidden className="mt-6 grid grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex h-[110px] flex-col gap-2.5 rounded-[14px] border border-line p-5"><Line w={45} /><span className="h-5 w-12 rounded bg-line" /></div>
          ))}
        </div>
        <div aria-hidden className="mt-6 grid grid-cols-2 gap-4">
          {[0, 1].map((i) => (
            <div key={i} className="flex h-[380px] flex-col gap-3 rounded-[14px] border border-line p-5">
              {[70, 48, 48, 70, 70, 40].map((w, j) => <Line key={j} w={w} />)}
            </div>
          ))}
        </div>
      </main>
      {open && (
        <div role="alertdialog" aria-label="Call notification" className="fixed top-4 right-5 flex w-[360px] flex-col gap-3 rounded-2xl border border-line bg-white p-4 shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
          <div className="flex gap-3">
            <Avatar name="Kabir" size={40} />
            <div className="flex flex-1 flex-col gap-[3px]">
              <p className={`text-[11px] leading-[14px] font-semibold tracking-wide ${live ? "text-[#d94848]" : "text-body"}`}>{live ? "● LIVE NOW" : "STARTS IN 10 MIN"}</p>
              <p className="text-[15px] leading-5 font-semibold text-ink">{live ? "Kabir is waiting — your call has started" : "Your call with Kabir is coming up"}</p>
              <p className="text-xs leading-4 text-body">Kabir Singh · Video · 30 min</p>
            </div>
            <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="self-start text-[13px] text-faint">✕</button>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => (live ? setOpen(false) : setStage("live"))}>{live ? "Dismiss" : "Remind me in 5 min"}</Button>
            <Link href={`/bookings?call=${stage}`} className={`flex h-[34px] flex-1 items-center justify-center rounded-[10px] text-[13px] font-semibold text-white ${live ? "bg-[#d94848]" : "bg-ink"}`}>
              <Icon name="videocamera" size={14} className="mr-2 invert" />
              {live ? "Join now" : "Open lobby"}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
