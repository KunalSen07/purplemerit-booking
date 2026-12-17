import type { ReactNode } from "react";

export function Heading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-lg leading-7 font-medium">{title}</h1>
      <p className="text-base leading-6 text-body">{children}</p>
    </div>
  );
}
