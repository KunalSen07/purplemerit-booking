import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Checkbox({ size = 20, className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> & { size?: number }) {
  return (
    <input
      type="checkbox"
      style={{ width: size, height: size }}
      className={cn("checkbox", className)}
      {...props}
    />
  );
}
