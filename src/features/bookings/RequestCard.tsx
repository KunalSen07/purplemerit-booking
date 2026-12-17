import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { Request } from "@/server/bookings";

type Props = { request: Request; accepted: boolean; detailed: boolean; selected: boolean; busy: boolean; onDetails: () => void; onAccept: () => void; onDecline: () => void };

export function RequestCard({ request: r, accepted, detailed, selected, busy, onDetails, onAccept, onDecline }: Props) {
  return (
    <article aria-label={r.name} className={`flex flex-col gap-3.5 rounded-[14px] p-5 ${selected ? "border-[1.5px] border-ink" : "border border-line"}`}>
      <div className="flex gap-2">
        <Avatar name={r.name} size={24} src={`/images/avatars/${r.id}.png`} />
        <div className="flex flex-1 flex-col gap-1">
          <div className="flex items-center gap-4">
            <h3 className="text-base leading-6 font-semibold text-ink">{r.name}</h3>
            <span className="flex items-center gap-1.5 text-xs font-medium">
              <Icon name={r.kind === "Video" ? "videocamera" : "phone"} size={12} />
              {r.kind} · {r.minutes} min
            </span>
          </div>
          <p className="text-[13px] leading-[17px] text-body">{r.handle} · {r.note}</p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <p className="text-base font-semibold text-ink">{r.price}</p>
          <p className="flex items-center gap-1.5 rounded-full bg-[#fff4e5] px-2.5 py-1 text-[11px] leading-[14px] font-medium text-[#b06810]">
            <Icon name="clock" size={11} /> Respond in {r.respondIn}
          </p>
        </div>
      </div>
      <div className="flex flex-col items-start gap-2">
        <p className="flex items-center gap-1.5 text-[13px] leading-[17px] font-medium">
          <Icon name="calendar" size={12} /> {r.when}
        </p>
        {r.conflict && (
          <p className="flex items-center gap-1.5 rounded-md bg-panel px-2 py-1 text-[11px] leading-[14px] font-medium">
            <Icon name="clock" size={11} /> {r.conflict}
          </p>
        )}
        {detailed && <p className="text-[13px] leading-[17px] text-body">&ldquo;{r.teaser}&rdquo;</p>}
      </div>
      <div className="flex items-center gap-2.5">
        <button type="button" onClick={onDetails} className="mr-auto flex cursor-pointer items-center gap-1 text-[13px] font-medium">
          View details <Icon name="caretright" size={12} />
        </button>
        {!accepted && <Button variant="outline" onClick={onDecline} disabled={busy}>Decline</Button>}
        <Button variant="dark" onClick={onAccept} disabled={busy || accepted}>{accepted ? "✓ Accepted" : "Accept"}</Button>
      </div>
    </article>
  );
}
