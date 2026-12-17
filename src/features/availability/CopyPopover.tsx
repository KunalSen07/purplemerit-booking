import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { formatBlock, sameHours, type Day } from "./model";

export function CopyPopover({ days, from, onCopy, onCancel }: { days: Day[]; from: number; onCopy: (to: number[]) => void; onCancel: () => void }) {
  const source = days[from];
  const others = days.map((day, i) => ({ day, i, same: sameHours(day, source) })).filter((o) => o.i !== from);
  // Weekdays that differ; if they all match already, any other working day that differs.
  const [picked, setPicked] = useState(() => {
    const differing = others.filter((o) => !o.same);
    const weekdays = differing.filter((o) => o.i < 5);
    return (weekdays.length ? weekdays : differing.filter((o) => o.day.on)).map((o) => o.i);
  });
  const same = others.filter((o) => o.same).map((o) => o.day.name.slice(0, 3));
  return (
    <div role="dialog" aria-label={`Copy ${source.name}’s hours`} className="absolute top-8 right-0 z-10 flex w-[280px] flex-col gap-2.5 rounded-xl border border-[#e6e3de] bg-white p-4 text-left shadow-[0_8px_24px_rgba(0,0,0,0.16)]">
      <p className="text-sm leading-[18px] font-semibold text-ink">Copy {source.name}&rsquo;s hours to</p>
      <p className="text-xs leading-4 text-body">{source.blocks.map(formatBlock).join(", ")}</p>
      {same.length > 0 && <p className="rounded-lg bg-panel px-2.5 py-2 text-xs text-body">{same.length > 1 ? `${same.slice(0, -1).join(", ")} and ${same.at(-1)}` : same[0]} already have these hours — nothing to copy there.</p>}
      {others.map(({ day, i, same: matches }) => (
        <label key={day.name} className="flex items-center gap-2.5 py-1 text-[13px] leading-[17px] font-medium">
          <Checkbox size={18} disabled={matches} checked={matches || picked.includes(i)} onChange={(e) => setPicked(e.target.checked ? [...picked, i] : picked.filter((x) => x !== i))} />
          <span className="flex-1">{day.name}</span>
          <span className="text-[11px] text-faint">{matches ? "Same hours" : !day.on && "Turns it on"}</span>
        </label>
      ))}
      <p className="text-[11px] leading-[14px] text-faint">Replaces the hours on the days you pick.</p>
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
        <Button variant="dark" disabled={picked.length === 0} onClick={() => onCopy(picked)}>
          {picked.length === 0 ? "Copy" : `Copy to ${picked.length === 1 ? days[picked[0]].name : `${picked.length} days`}`}
        </Button>
      </div>
    </div>
  );
}
