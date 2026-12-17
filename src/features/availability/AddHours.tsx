import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { formatTime, overlaps, type Block } from "./model";

const TIMES = Array.from({ length: 35 }, (_, i) => 6 * 60 + i * 30);

function TimeSelect({ label, value, options, disabled, onPick }: { label: string; value: number; options: number[]; disabled: (t: number) => boolean; onPick: (t: number) => void }) {
  const [open, setOpen] = useState(false);
  // Open the list just above the chosen time.
  const scrollToValue = (list: HTMLUListElement | null) => {
    if (list) list.scrollTop = Math.max(0, options.indexOf(value) - 2) * 33;
  };
  return (
    <div className="relative">
      <button type="button" aria-label={`${label} ${formatTime(value)}`} aria-expanded={open} onClick={() => setOpen(!open)} className="h-[33px] cursor-pointer rounded-lg bg-white px-3 text-[13px] font-medium aria-expanded:border-[1.5px] aria-expanded:border-ink [&:not([aria-expanded=true])]:border [&:not([aria-expanded=true])]:border-line">
        {formatTime(value)} <Icon name="caretdown" size={11} className="ml-1.5 inline" />
      </button>
      {open && (
        <ul ref={scrollToValue} role="listbox" aria-label={label} className="absolute top-10 left-0 z-10 max-h-[247px] w-[190px] overflow-y-auto rounded-[10px] border border-[#e6e3de] bg-white p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.14)]">
          {options.map((t) => (
            <li key={t} role="option" aria-selected={t === value} aria-disabled={disabled(t) || undefined}>
              <button type="button" disabled={disabled(t)} onClick={() => { onPick(t); setOpen(false); }} className={cn("flex w-full cursor-pointer justify-between rounded-md px-2.5 py-[7px] text-[13px] leading-[17px] text-ink disabled:cursor-default disabled:text-[#bebdc4]", t === value && "bg-[#f3f2f0] font-semibold")}>
                {formatTime(t)}
                {disabled(t) && <span className="text-[10px]">In use</span>}
                {t === value && <span aria-hidden>✓</span>}
              </button>
            </li>
          ))}
          <li role="presentation" className="sticky -bottom-1.5 border-t border-[#e6e3de] bg-white px-2.5 py-1.5 text-[11px] leading-[14px] text-faint">Times already in your hours are greyed out.</li>
        </ul>
      )}
    </div>
  );
}

export function AddHours({ blocks, onAdd, onCancel }: { blocks: Block[]; onAdd: (b: Block) => void; onCancel: () => void }) {
  const free = (start: number) => !overlaps(blocks, { start, end: start + 30 });
  const first = TIMES.find((t) => t >= 19 * 60 && free(t)) ?? TIMES.find(free) ?? TIMES[0];
  const [start, setStart] = useState(first);
  const [end, setEnd] = useState(first + 120);
  const valid = end > start && !overlaps(blocks, { start, end });
  return (
    <div className="flex basis-full items-center gap-2">
      <TimeSelect label="Start time" value={start} options={TIMES} disabled={(t) => !free(t)} onPick={(t) => { setStart(t); if (end <= t) setEnd(t + 60); }} />
      <span>–</span>
      <TimeSelect label="End time" value={end} options={TIMES.map((t) => t + 30).filter((t) => t > start)} disabled={(t) => overlaps(blocks, { start, end: t })} onPick={setEnd} />
      <button type="button" aria-label="Save hours" disabled={!valid} onClick={() => onAdd({ start, end })} className="size-7 cursor-pointer rounded-md bg-ink text-white disabled:opacity-40">✓</button>
      <button type="button" aria-label="Cancel adding hours" onClick={onCancel} className="size-7 cursor-pointer text-body">✕</button>
    </div>
  );
}
