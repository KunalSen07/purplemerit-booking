import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/cn";
import type { Request } from "@/server/bookings";

const REASONS = ["I’m not available then", "Not something I offer", "Fully booked this week", "Other"];

export function DeclineModal({ request: r, busy, onClose, onConfirm }: { request: Request; busy: boolean; onClose: () => void; onConfirm: () => void }) {
  const [reason, setReason] = useState(REASONS[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const first = r.name.split(" ")[0];
  return (
    <Modal label={`Decline ${first}’s request?`} onClose={onClose} className="w-[560px] rounded-[18px] [@media(min-height:900px)]:mt-[245px]!">
      <div className="flex flex-col gap-[18px] p-7">
        <div className="flex gap-3">
          <div className="flex flex-1 flex-col gap-[3px]">
            <h2 className="text-[19px] leading-[25px] font-semibold text-ink">Decline {first}&rsquo;s request?</h2>
            <p className="text-[13px] leading-[17px] text-body">{r.when.split(" –")[0]} PM · {r.kind} · {r.minutes} min · {r.price}</p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="cursor-pointer self-start text-[15px] text-body">✕</button>
        </div>
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-[13px] font-semibold">Reason</legend>
          <div className="flex flex-wrap gap-2">
            {REASONS.map((x) => (
              <button key={x} type="button" aria-pressed={x === reason} onClick={() => setReason(x)} className={cn("cursor-pointer rounded-full border border-line px-3 py-[7px] text-[13px] leading-[17px] font-medium", x === reason && "border-ink bg-ink text-white")}>
                {x}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] leading-[17px] font-semibold">Message for {first} <span className="font-normal text-faint">(optional)</span></span>
          <span className="text-xs leading-[17px] text-body">{first} will see this. A short note on why helps.</span>
          <span className="rounded-[10px] border-[1.5px] border-ink px-3.5 pt-3 pb-2.5">
            <textarea
              value={message}
              maxLength={300}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`}
              className="block h-[52px] w-full resize-none text-sm leading-[21px] outline-none placeholder:text-[#a09fa8]"
            />
            <span className="block text-right text-[11px] text-faint">{message.length} / 300</span>
          </span>
        </label>
        <label className="flex gap-2.5">
          <Checkbox size={18} checked={sendLink} onChange={(e) => setSendLink(e.target.checked)} />
          <span className="flex flex-col gap-0.5">
            <span className="text-sm leading-[18px] font-medium text-ink">Send my booking link so {first} can pick another time</span>
            <span className="text-xs leading-4 text-body">They&rsquo;ll see your open times for the next 30 days.</span>
          </span>
        </label>
        <p className="flex items-center gap-2 rounded-[10px] bg-panel px-3 py-2.5 text-xs leading-[17px]">
          <Icon name="wallet" size={14} /> {first} gets {r.possessive} {r.price} back automatically. The slot opens up for others.
        </p>
        <div className="flex justify-end gap-2.5">
          <Button variant="outlineLg" onClick={onClose}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm} disabled={busy}>Decline request</Button>
        </div>
      </div>
    </Modal>
  );
}
