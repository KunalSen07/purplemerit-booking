import type { ReactNode } from "react";
import { Icon } from "./Icon";

export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="flex items-center gap-1.5 font-inter text-xs leading-[15px] text-danger">
      <Icon name="warning" size={14} />
      {children}
    </p>
  );
}
