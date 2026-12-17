"use client";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Toast } from "@/components/ui/Toast";
import { ApiError, postJson } from "@/lib/api";
import { useStored } from "@/lib/useStored";
import { REQUESTS, UPCOMING } from "@/server/bookings";
import { Sidebar } from "../dashboard/Sidebar";
import { DeclineModal } from "./DeclineModal";
import { Intro } from "./Intro";
import { RequestCard } from "./RequestCard";
import { RequestPanel } from "./RequestPanel";
import { SideColumn } from "./SideColumn";
import { UpcomingList, type CallState } from "./UpcomingList";

const STATS = ["Total live streams", "Total video calls", "Total audio calls", "Total bookings"];

function Section({ title, count, hint, children }: { title: string; count: number; hint?: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <h2 className="text-[11px] leading-[14px] font-semibold tracking-[0.6px] text-body">{title}</h2>
        <span className="rounded-full bg-panel px-[7px] py-0.5 text-[11px] leading-[14px] font-semibold text-ink">{count}</span>
        {hint && <p className="ml-auto text-xs text-faint">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

/** `tabs` is the Brands/Fans layout used in two of the design frames. */
export function BookingsScreen({ call, intro, tabs = false }: { call: CallState; intro: boolean; tabs?: boolean }) {
  const [audience, setAudience] = useState<"Brands" | "Fans">("Fans");
  const [status, setStatus] = useStored<Record<string, "accept" | "decline">>("requests", {});
  const [upcoming, setUpcoming] = useStored("upcoming", UPCOMING);
  const [panel, setPanel] = useState<string | null>(null);
  const [declining, setDeclining] = useState<string | null>(null);
  const [undo, setUndo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const declined = Object.values(status).includes("decline");
  const detailed = tabs || declined;
  const visible = REQUESTS.filter((r) => status[r.id] !== "decline");
  const pending = visible.filter((r) => !status[r.id]);
  const find = (id: string | null) => REQUESTS.find((r) => r.id === id);

  async function respond(id: string, decision: "accept" | "decline") {
    setBusy(true);
    setError(null);
    try {
      await postJson(`/api/requests/${id}`, { decision });
      setStatus((s) => ({ ...s, [id]: decision }));
      setUndo(decision === "decline" ? id : null);
      setPanel(null);
      setDeclining(null);
    } catch (cause) {
      if (!(cause instanceof ApiError)) throw cause;
      setError(cause.message);
    } finally {
      setBusy(false);
    }
  }

  const decline = (id: string) => {
    setPanel(null);
    setDeclining(id);
  };
  const undone = find(undo);
  const open = find(panel);
  const refusing = find(declining);

  return (
    <div className="flex min-h-dvh">
      <Sidebar active="Bookings" />
      <main className="min-w-0 flex-1">
        {intro ? <Intro /> : (
          <div className="flex flex-col gap-8 pt-8 pr-10 pb-12 pl-[34px]">
            <header className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col gap-1.5">
                <h1 className="text-2xl leading-[31px] font-semibold text-ink">Bookings</h1>
                <p className="text-sm leading-[18px] text-body">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
              </div>
              <div className="flex gap-2.5">
              <Link href="/bookings/availability" className="flex h-[42px] items-center gap-2 rounded-[10px] border border-line px-[18px] text-sm font-semibold text-ink">
                <Icon name="calendar" /> Manage availability &amp; Pricing
              </Link>
              {tabs && <Button variant="darkLg" className="h-[42px]!"><Icon name="handshake" className="invert" /> Schedule a brand call</Button>}
              </div>
            </header>
            {!tabs && (
            <div className="grid grid-cols-2 gap-6 border-b border-[#ededed] pb-6 xl:mr-[7px] xl:grid-cols-4">
              {STATS.map((label) => (
                <div key={label} className="flex flex-col gap-5 rounded-[7px] border border-[#ededed] px-2.5 pt-2.5 pb-6">
                  <div className="flex gap-[5px] rounded bg-[#f5f5f5] p-1.5">
                    <span className="flex size-[19px] items-center justify-center rounded bg-[#e5deeb]"><Icon name="broadcast" size={15} /></span>
                    <div className="flex flex-col gap-[3px]">
                      <p className="text-[15px] leading-[21px] text-[#757575]">{label}</p>
                      <p className="text-lg leading-5 font-semibold text-black">1,000</p>
                    </div>
                  </div>
                  <p className="flex items-center gap-1 text-base leading-[22px] text-[#999]"><Icon name="trendup" size={21} /><span className="text-[#393]">+12</span> from last week</p>
                </div>
              ))}
            </div>
            )}
            <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
              <div className="flex min-w-0 flex-1 flex-col gap-6">
                <div className="-mb-0.5 flex items-center">
                  {tabs && (
                    <div role="tablist" className="flex gap-1 rounded-xl border border-line p-1">
                      {(["Brands", "Fans"] as const).map((t) => (
                        <button key={t} type="button" role="tab" aria-selected={audience === t} onClick={() => setAudience(t)} className={`cursor-pointer rounded-lg px-4 py-2 text-[13px] font-semibold ${audience === t ? "bg-ink text-white" : "text-body"}`}>{t}</button>
                      ))}
                    </div>
                  )}
                  <button type="button" className="ml-auto flex items-center gap-1 text-sm leading-[18px] font-medium">Past calls <Icon name="caretright" size={12} /></button>
                </div>
                {error && <p role="alert" className="text-sm text-danger">{error}</p>}
                <Section title="NEEDS YOUR RESPONSE" count={pending.length} hint="Unanswered requests expire after 48h, or 2h before the call">
                  {visible.length === 0 && <p className="rounded-[14px] border border-line p-5 text-sm text-body">Nothing needs your response.</p>}
                  {visible.map((r) => (
                    <RequestCard key={r.id} request={r} accepted={status[r.id] === "accept"} detailed={detailed} selected={panel === r.id} busy={busy} onDetails={() => setPanel(r.id)} onAccept={() => respond(r.id, "accept")} onDecline={() => decline(r.id)} />
                  ))}
                </Section>
                <Section title="UPCOMING" count={upcoming.length}>
                  <UpcomingList calls={upcoming} state={call} onCancelAll={() => setUpcoming([])} />
                </Section>
                {upcoming.length === 0 && <Button variant="outline" className="self-start" onClick={() => setUpcoming(UPCOMING)}>Undo cancel</Button>}
              </div>
              <SideColumn state={call} summary={declined} bookingLink={tabs} />
            </div>
          </div>
        )}
      </main>
      {open && <RequestPanel request={open} onClose={() => setPanel(null)} onAccept={() => respond(open.id, "accept")} onDecline={() => decline(open.id)} />}
      {refusing && <DeclineModal request={refusing} busy={busy} onClose={() => setDeclining(null)} onConfirm={() => respond(refusing.id, "decline")} />}
      {undone && (
        <Toast>
          Request declined · {undone.name.split(" ")[0]} is refunded {undone.price}
          <button type="button" className="cursor-pointer font-bold" onClick={() => { setStatus((s) => { const next = { ...s }; delete next[undone.id]; return next; }); setUndo(null); }}>Undo</button>
        </Toast>
      )}
    </div>
  );
}
