import type { CSSProperties, ReactNode } from "react";

/** Figma pins some cards to a fixed top instead of centring them. Short windows still centre. */
export function Pinned({ top, className, children }: { top: number; className: string; children: ReactNode }) {
  return (
    <div
      style={{ "--top": `${top - 16}px` } as CSSProperties}
      className={`flex w-full justify-center [@media(min-height:900px)]:mt-(--top) [@media(min-height:900px)]:self-start ${className}`}
    >
      {children}
    </div>
  );
}
