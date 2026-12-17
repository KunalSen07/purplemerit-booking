"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { Toast } from "@/components/ui/Toast";
import { ApiError, postJson } from "@/lib/api";
import { cn } from "@/lib/cn";
import { useStored } from "@/lib/useStored";
import { Sidebar } from "../dashboard/Sidebar";
import { AddHours } from "./AddHours";
import { CopyPopover } from "./CopyPopover";
import { INITIAL, RECOMMENDED, addBlock, copyHours, formatBlock, setDay, type Availability } from "./model";
import { TimeOffModal } from "./TimeOffModal";

const RULES = [
  ["break", "Break between calls", ["None", "15 min", "30 min"]],
  ["notice", "Notice before a booking", ["2 hours", "24 hours", "48 hours"]],
  ["ahead", "Book up to", ["14 days ahead", "30 days ahead", "60 days ahead"]],
] as const;

const card = "flex flex-col rounded-[14px] border border-line";
const chip = "h-[33px] cursor-pointer rounded-lg border border-[#d8d5cf] bg-white px-3 text-[13px] font-medium text-ink";

/** `tabs` shows the Availability/Pricing switch used in two of the design frames. */
export function AvailabilityScreen({ tabs }: { tabs: boolean }) {
  const router = useRouter();
  const [saved, setSaved] = useStored<Availability>("availability", INITIAL);
  const [draft, setDraft] = useState<Availability>(saved);
  const [adding, setAdding] = useState<number | null>(null);
  const [copying, setCopying] = useState<number | null>(null);
  const [timeOff, setTimeOff] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [leaving, setLeaving] = useState<string | null>(null);
  const [tab, setTab] = useState<"availability" | "pricing">("availability");
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft);

  // Warn before the browser closes or reloads with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(false), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const change = (next: Availability) => {
    setDraft(next);
    setToast(false);
  };

  async function save(): Promise<boolean> {
    setSaving(true);
    setError(null);
    try {
      await postJson("/api/availability", draft);
      setSaved(draft);
      setToast(true);
      return true;
    } catch (cause) {
      if (!(cause instanceof ApiError)) throw cause;
      setError(cause.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  /** `target` is a route, or "pricing" for the tab. Returns false when we must ask first. */
  function guard(target: string) {
    if (!dirty) return true;
    setLeaving(target);
    return false;
  }
  const go = (target: string) => (target === "pricing" ? setTab("pricing") : router.push(target));
  const toPricing = leaving === "pricing";

  return (
    <div className="flex min-h-dvh">
      <Sidebar active="Bookings" onNavigate={guard} />
      <main className="min-w-0 flex-1 px-10 pt-7 pb-12">
        <button type="button" onClick={() => guard("/bookings") && go("/bookings")} className="flex cursor-pointer items-center gap-1.5 text-[13px] leading-[17px] font-medium text-body">
          <Icon name="arrowleft" size={14} /> Bookings
        </button>
        <header className="mt-6 flex flex-wrap items-center gap-3">
          <div className="mr-auto flex flex-col gap-1.5">
            <h1 className="text-2xl leading-[31px] font-semibold text-ink">{tabs ? "Availability & pricing" : "Availability"}</h1>
            <p className="text-sm leading-[18px] text-body">Set when people can book you, and what your calls cost.</p>
          </div>
          <span className="flex h-[39px] items-center gap-2 rounded-[10px] border border-line px-3.5 text-[13px] font-medium"><Icon name="globe" /> Asia/Kolkata (IST) <Icon name="caretdown" size={11} /></span>
          <Button variant="darkLg" disabled={(!dirty && adding === null && copying === null) || saving} onClick={save} className={cn(saving && "disabled:bg-heading! disabled:text-white!")}>
            {saving ? "Saving…" : "Save availability"}
          </Button>
        </header>
        {error && <p role="alert" className="mt-2 text-right text-sm text-danger">{error}</p>}
        {tabs && (
          <div role="tablist" className="mt-6 flex w-fit gap-1 rounded-xl border border-line p-1">
            {(["availability", "pricing"] as const).map((t) => (
              <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => (t === "availability" || guard(t)) && setTab(t)} className={cn("flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-[13px] font-semibold capitalize", tab === t && "bg-ink text-white")}>
                <Icon name={t === "availability" ? "calendar" : "currencycircledollar"} size={14} className={tab === t ? "invert" : undefined} />
                {t}
              </button>
            ))}
          </div>
        )}
        {tab === "pricing" ? (
          <p className="mt-6 text-sm text-body">The design file has no Pricing screen yet.</p>
        ) : (
          <div className="mt-6 flex flex-col gap-6 xl:flex-row xl:items-start">
            <section className={cn(card, "min-w-0 flex-1 gap-[18px] p-6")}>
              <div className="flex flex-col gap-1">
                <h2 className="text-base leading-[21px] font-semibold text-ink">Weekly hours</h2>
                <p className="text-[13px] leading-[18px] text-body">Set when you&rsquo;re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent&rsquo;s hours while it&rsquo;s on.</p>
              </div>
              <ul className="divide-y divide-line">
                {draft.days.map((day, i) => (
                  <li key={day.name} className="flex items-center gap-4 py-3 first:pt-3">
                    <Checkbox aria-label={`${day.name} available`} checked={day.on} onChange={(e) => change(setDay(draft, i, { on: e.target.checked }))} />
                    <span className={cn("w-[100px] text-sm font-semibold text-ink", !day.on && "font-medium text-faint")}>{day.name}</span>
                    <div className="flex flex-1 flex-wrap items-center gap-2">
                      {!day.on && <span className="text-[13px] text-faint">Unavailable</span>}
                      {day.on && day.blocks.map((b, j) => (
                        <button key={b.start} type="button" title="Remove these hours" aria-label={`Remove ${day.name} ${formatBlock(b)}`} onClick={() => change(setDay(draft, i, { blocks: day.blocks.filter((_, k) => k !== j) }))} className={cn(chip, "hover:line-through")}>
                          {formatBlock(b)}
                        </button>
                      ))}
                      {day.on && (adding === i
                        ? <AddHours blocks={day.blocks} onCancel={() => setAdding(null)} onAdd={(b) => { change(addBlock(draft, i, b)); setAdding(null); }} />
                        : <button type="button" aria-label={`Add hours on ${day.name}`} onClick={() => setAdding(i)} className={cn(chip, "w-[30px] px-0")}>+</button>)}
                    </div>
                    <div className="relative">
                      <button type="button" aria-label={`Copy ${day.name} hours`} disabled={!day.on || day.blocks.length === 0} onClick={() => setCopying(copying === i ? null : i)} className={cn("cursor-pointer text-xs font-medium text-faint disabled:cursor-default", copying === i && "text-ink")}>Copy</button>
                      {copying === i && <CopyPopover days={draft.days} from={i} onCancel={() => setCopying(null)} onCopy={(to) => { change(copyHours(draft, i, to)); setCopying(null); }} />}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="flex gap-2.5 rounded-[10px] bg-panel px-3.5 py-3 text-xs leading-[18px]">
                <Icon name="shield" size={14} /> Changes to your hours only apply to new bookings — calls already booked won&rsquo;t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
              </p>
            </section>
            <div className="flex w-full flex-col gap-4 xl:w-[360px] xl:shrink-0">
              <section className={cn(card, "gap-3 p-5")}>
                <h2 className="text-[15px] leading-5 font-semibold text-ink">Unavailable days</h2>
                <p className="text-xs leading-4 text-body">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
                {draft.timeOff.map((t) => (
                  <div key={t.id} className="flex items-center gap-3 rounded-[10px] bg-panel px-3 py-2.5">
                    <div className="w-11 text-center"><p className="text-[10px] leading-[13px] font-semibold text-faint">OCT</p><p className="text-[15px] leading-5 font-semibold text-ink">{t.from === t.to ? t.from : `${t.from}–${t.to}`}</p></div>
                    <div className="flex-1"><p className="text-[13px] font-semibold text-ink">{t.note}</p><p className="text-xs text-body">Unavailable all day</p></div>
                    <button type="button" aria-label={`Remove ${t.note}`} onClick={() => change({ ...draft, timeOff: draft.timeOff.filter((x) => x.id !== t.id) })} className="cursor-pointer text-xs text-faint">✕</button>
                  </div>
                ))}
                <Button variant="outline" onClick={() => setTimeOff(true)}>Add unavailable days</Button>
              </section>
              <section className={cn(card, "gap-3.5 p-5")}>
                <h2 className="text-[15px] leading-5 font-semibold text-ink">Booking rules</h2>
                <p className="text-xs leading-4 text-body">Recommended settings — most creators keep these.</p>
                {RULES.map(([key, title, options]) => (
                  <label key={key} className="flex items-center justify-between text-[13px] font-medium">
                    {title}
                    <select value={draft.rules[key]} onChange={(e) => change({ ...draft, rules: { ...draft.rules, [key]: e.target.value } })} className="select h-[31px] cursor-pointer rounded-lg bg-panel pr-7 pl-2.5 text-ink">
                      {options.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </label>
                ))}
                <button type="button" onClick={() => change({ ...draft, rules: RECOMMENDED })} className="cursor-pointer self-start text-xs font-semibold">Reset to recommended</button>
              </section>
              <section className={cn(card, "gap-2.5 p-5")}>
                <h2 className="text-[15px] leading-5 font-semibold text-ink">Barter collaborations</h2>
                <p className="text-xs leading-4 text-body">Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.</p>
                <p className="text-[13px] font-semibold text-ink">● Available to you — under 10,000 Instagram followers</p>
                <p className="text-xs leading-4 text-body">AI never takes a barter call, even if your AI agent is on. You&rsquo;ll handle those yourself.</p>
              </section>
            </div>
          </div>
        )}
      </main>
      <div className="fixed right-8 bottom-6 flex items-center gap-2.5 rounded-full border border-line bg-white py-2 pr-2 pl-4 shadow-[0_8px_24px_rgba(0,0,0,0.14)]">
        <Icon name="globe" size={14} />
        <div className="mr-1"><p className="text-[11px] leading-[14px] font-medium text-body">Your booking page</p><p className="text-[13px] font-semibold text-ink">creator.link/aisha</p></div>
        <Button variant="outline" className="rounded-full!" onClick={() => navigator.clipboard?.writeText("https://creator.link/aisha")}>Copy</Button>
        <Button variant="dark" className="rounded-full!"><Icon name="arrowupright" size={12} className="invert" /> Open</Button>
      </div>
      {toast && <Toast tone="bg-[#2e9260]">Availability saved · Your booked calls stay as they are</Toast>}
      {timeOff && <TimeOffModal taken={draft.timeOff} onClose={() => setTimeOff(false)} onAdd={(t) => { change({ ...draft, timeOff: [...draft.timeOff, t] }); setTimeOff(false); }} />}
      {leaving && (
        <Modal label="Save changes to availability?" onClose={() => setLeaving(null)} className="w-[440px] rounded-[18px]">
          <div className="flex flex-col gap-3.5 p-6">
            <h2 className="text-lg leading-[23px] font-semibold text-ink">Save changes to availability?</h2>
            <p className="text-sm leading-[21px] text-body">
              You changed your weekly hours. {toPricing ? "Save them before you switch to Pricing, or they’ll be lost." : "If you leave now, these changes won’t be saved."}
            </p>
            <div className="flex gap-2.5">
              <Button variant="outlineLg" className="flex-1" onClick={() => { setDraft(saved); setLeaving(null); go(leaving); }}>Discard</Button>
              <Button variant="darkLg" className="flex-1" disabled={saving} onClick={async () => { const ok = await save(); setLeaving(null); if (ok) go(leaving); }}>
                {toPricing ? "Save availability" : "Save and leave"}
              </Button>
            </div>
            <button type="button" onClick={() => setLeaving(null)} className="cursor-pointer text-[13px] font-semibold">{toPricing ? "Stay on Availability" : "Keep editing"}</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
