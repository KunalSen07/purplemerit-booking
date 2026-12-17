import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/cn";
import type { TimeOff } from "./model";

/** The design shows October 2026, which starts on a Thursday; today is the 12th. */
const BOOKED = [{ name: "Ananya Rao", date: 21, info: "Wed, Oct 21 · 6:00 PM · Voice" }, { name: "Mamaearth", date: 22, info: "Thu, Oct 22 · 2:00 PM · Video" }];
const label = (d: number) => new Date(Date.UTC(2026, 9, d)).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });

export function TimeOffModal({ taken, onClose, onAdd }: { taken: TimeOff[]; onClose: () => void; onAdd: (t: TimeOff) => void }) {
  const [range, setRange] = useState<{ from: number; to: number } | null>(null);
  const [note, setNote] = useState("");
  const blocked = (d: number) => d < 12 || taken.some((t) => d >= t.from && d <= t.to);
  const clashes = range ? BOOKED.filter((b) => b.date >= range.from && b.date <= range.to) : [];
  const count = range ? range.to - range.from + 1 : 0;

  function pick(d: number) {
    const extend = range && range.from === range.to && d > range.from && !taken.some((t) => t.from > range.from && t.from <= d);
    setRange(extend ? { from: range.from, to: d } : { from: d, to: d });
  }

  return (
    <Modal label="Add unavailable days" onClose={onClose} className="w-[560px] rounded-[18px] [@media(min-height:900px)]:mt-[60px]!">
      <div className="flex flex-col gap-[18px] p-7">
        <div className="flex gap-3">
          <div className="flex flex-1 flex-col gap-1">
            <h2 className="text-xl leading-[26px] font-semibold text-ink">Add unavailable days</h2>
            <p className="text-[13px] leading-[17px] text-body">Pick the days you&rsquo;re not available. No one can book you on these days.</p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="cursor-pointer self-start text-[15px] text-body">✕</button>
        </div>
        <div className="rounded-xl border border-[#e6e3de] px-4 pt-3 pb-3">
          <div className="mb-1 flex h-6 items-center justify-between text-sm leading-[18px] font-semibold text-ink">
            <span aria-hidden className="text-faint">‹</span> October 2026 <span aria-hidden className="text-faint">›</span>
          </div>
          <div className="grid grid-cols-7 gap-y-1.5 text-center">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <span key={d} className="py-1 text-[11px] font-medium text-faint">{d}</span>)}
            {Array.from({ length: 3 }, (_, i) => <span key={i} />)}
            {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
              const inside = range && d >= range.from && d <= range.to;
              const edge = range && (d === range.from || d === range.to);
              return (
                <button key={d} type="button" aria-label={label(d)} aria-pressed={Boolean(inside)} disabled={blocked(d)} onClick={() => pick(d)} className={cn("h-9 cursor-pointer text-[13px] disabled:cursor-default disabled:text-[#bebdc4]", inside && "bg-disabled", edge && "rounded-md bg-ink text-white")}>
                  {d}
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-[11px] text-faint">Oct 15–18 is already unavailable (Travelling).</p>
        </div>
        {range && (
          <p className="flex items-center gap-2 rounded-lg bg-panel px-3 py-2.5 text-[13px] font-semibold">
            <Icon name="calendar" size={12} />
            {label(range.from)}{count > 1 && ` – ${label(range.to)}`} · {count} {count === 1 ? "day" : "days"} unavailable
          </p>
        )}
        <label className="flex flex-col gap-1.5 text-xs font-semibold">
          Note for yourself (optional)
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Goa shoot" maxLength={60} className="h-10 rounded-lg border border-line px-3 text-[13px] font-normal outline-none focus:border-ink" />
        </label>
        {clashes.length > 0 && (
          <div className="flex flex-col gap-2 rounded-[10px] bg-[#fff4e5] p-4 text-[13px] leading-[19px] text-[#b06810]">
            <p className="flex items-center gap-1.5 font-semibold"><Icon name="warning" size={12} /> {clashes.length} booked {clashes.length === 1 ? "call falls" : "calls fall"} on these days</p>
            {clashes.map((c) => <p key={c.name} className="text-ink"><strong>{c.name}</strong> · {c.info}</p>)}
            <p>These calls stay booked. If you can&rsquo;t make one, cancel it from Upcoming — they&rsquo;ll get your booking link to pick another time.</p>
          </div>
        )}
        <div className="flex justify-end gap-2.5">
          <Button variant="outlineLg" onClick={onClose}>Cancel</Button>
          <Button variant="darkLg" disabled={!range} onClick={() => range && onAdd({ id: `off-${range.from}`, ...range, note: note.trim() || "Time off" })}>Add unavailable days</Button>
        </div>
      </div>
    </Modal>
  );
}
