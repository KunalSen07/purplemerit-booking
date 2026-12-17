import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "h-12 rounded-lg bg-ink text-white disabled:bg-disabled disabled:text-disabled-text",
  accent: "h-12 rounded-lg bg-accent text-white disabled:bg-disabled disabled:text-disabled-text",
  social: "h-[42px] rounded-xl border border-line bg-soft text-heading",
  secondary: "h-12 rounded-lg border border-line bg-white text-heading",
  ghost: "text-body",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants };

export function Button({ variant = "primary", type = "button", className, ...props }: Props) {
  return (
    <button
      type={type}
      className={cn(
        "flex cursor-pointer items-center justify-center gap-2.5 px-6 text-base leading-6 font-semibold disabled:cursor-default",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
