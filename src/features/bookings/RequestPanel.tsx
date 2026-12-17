import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import type { Request } from "@/server/bookings";

export function RequestPanel({ request: r, onClose, onAccept, onDecline }: { request: Request; onClose: () => void; onAccept: () => void; onDecline: () => void }) {
  const first = r.name.split(" ")[0];
  const rows = [
    ["videocamera", "Call", `${r.kind} call · ${r.minutes} min`, ""],
    ["calendar", "When", `${r.when} IST`, r.conflict ? "1 other request for this time — the first one you accept gets the slot" : ""],
    ["wallet", "Payment", `${r.price} paid`, `Held safely until you accept. Refunded to ${first} automatically if you decline.`],
  ];
  return (
    <Modal label={`Request from ${r.name}`} onClose={onClose} scrim="backdrop:bg-black/20" className="mr-0 h-dvh max-h-dvh w-[500px] shadow-[-8px_0_32px_rgba(0,0,0,0.16)]">
      <div className="flex h-full flex-col gap-5 p-7">
        <div className="flex gap-3.5">
          <Avatar name={r.name} size={52} className="text-xl" />
          <div className="flex flex-1 flex-col gap-1">
            <h2 className="text-[19px] leading-[25px] font-semibold text-ink">{r.name}</h2>
            <p className="text-[13px] leading-[17px] text-body">{r.handle} · Fan since {r.since}</p>
            <div className="flex gap-1.5 text-[11px] leading-[14px] font-medium">
              <span className="rounded-full bg-panel px-2.5 py-1">{r.note}</span>
              <span className="rounded-full bg-[#fff4e5] px-2.5 py-1 text-[#b06810]">Respond in {r.respondIn}</span>
            </div>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="cursor-pointer self-start text-base text-body">✕</button>
        </div>
        <hr className="border-line" />
        <dl className="flex flex-col gap-3.5">
          {rows.map(([icon, term, value, hint]) => (
            <div key={term} className="flex gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-panel"><Icon name={icon} size={14} /></span>
              <div className="flex flex-col gap-0.5">
                <dt className="text-xs leading-4 text-body">{term}</dt>
                <dd className="text-sm leading-[18px] font-semibold text-ink">{value}</dd>
                {hint && <dd className="text-xs leading-[17px] text-faint">{hint}</dd>}
              </div>
            </div>
          ))}
        </dl>
        <div className="flex flex-col gap-1.5 rounded-xl bg-panel px-4 py-3.5">
          <p className="text-xs leading-4 font-semibold text-body">Message from {first}</p>
          <p className="text-sm leading-[21px]">&ldquo;{r.message}&rdquo;</p>
        </div>
        <div className="mt-auto flex justify-end gap-2.5 border-t border-line pt-4">
          <Button variant="dangerOutline" onClick={onDecline}>Decline</Button>
          <Button variant="darkLg" onClick={onAccept}>Accept</Button>
        </div>
      </div>
    </Modal>
  );
}
