import type { FormEventHandler, ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

/** Card with a back arrow, used by every step after the first. */
export function BackCard({ onBack, onSubmit, children }: { onBack: () => void; onSubmit: FormEventHandler; children: ReactNode }) {
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="flex w-full max-w-[560px] flex-col gap-6 rounded-3xl border border-line bg-white p-12 shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
    >
      <button type="button" onClick={onBack} aria-label="Back" className="w-4 cursor-pointer">
        <Icon name="arrowleft" />
      </button>
      {children}
    </form>
  );
}

export function EmailChip({ email, onEdit }: { email: string; onEdit: () => void }) {
  return (
    <div className="flex h-14 items-center justify-between rounded-lg bg-chip px-4 text-base leading-6">
      <span className="truncate">{email}</span>
      <button type="button" onClick={onEdit} className="cursor-pointer font-semibold text-ink">
        Edit
      </button>
    </div>
  );
}
