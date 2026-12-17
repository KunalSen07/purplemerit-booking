import type { ReactNode } from "react";

export function Toast({ children, tone = "bg-[#1a9e58]" }: { children: ReactNode; tone?: string }) {
  return (
    <div role="status" className={`fixed bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-xl px-4 py-3 text-[13px] leading-[17px] font-medium whitespace-nowrap text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] ${tone}`}>
      <span aria-hidden>✓</span>
      {children}
    </div>
  );
}
