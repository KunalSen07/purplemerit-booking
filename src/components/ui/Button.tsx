import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const big = "px-6 text-base leading-6 gap-2.5";
const variants = {
  primary: `${big} h-12 rounded-lg bg-ink text-white disabled:bg-disabled disabled:text-disabled-text`,
  accent: `${big} h-12 rounded-lg bg-accent text-white disabled:bg-disabled disabled:text-disabled-text`,
  social: `${big} h-[42px] rounded-xl border border-line bg-soft text-heading`,
  /* Dashboard buttons */
  dark: "h-[34px] gap-2 rounded-[10px] bg-ink px-3.5 text-[13px] text-white",
  outline: "h-[35px] gap-2 rounded-[10px] border border-line bg-white px-3.5 text-[13px] text-ink",
  darkLg: "h-10 gap-2 rounded-[10px] bg-ink px-[18px] text-sm text-white disabled:bg-[#eceae7] disabled:text-[#a09fa8]",
  outlineLg: "h-[42px] gap-2 rounded-[10px] border border-line bg-white px-[18px] text-sm text-ink",
  danger: "h-10 gap-2 rounded-[10px] bg-[#d94848] px-[18px] text-sm text-white",
  dangerOutline: "h-[42px] gap-2 rounded-[10px] border border-[#d94848] bg-white px-[18px] text-sm text-[#d94848]",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants };

export function Button({ variant = "primary", type = "button", className, ...props }: Props) {
  return (
    <button
      type={type}
      className={cn(
        "flex shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap disabled:cursor-default",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
