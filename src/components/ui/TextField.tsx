import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { FieldError } from "./FieldError";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  /** Show the label above the field. Otherwise it is only read by screen readers. */
  showLabel?: boolean;
  error?: string | null;
  trailing?: ReactNode;
};

export function TextField({ label, showLabel, error, trailing, className, ...props }: Props) {
  const id = useId();
  return (
    <div className={cn("flex flex-col", className ?? "gap-2")}>
      <label htmlFor={id} className={showLabel ? "-mb-0.5 text-[13px] leading-4 font-medium text-body" : "sr-only"}>
        {label}
      </label>
      <div
        className={cn(
          "flex h-14 items-center gap-2 rounded-lg border bg-white px-[15px] focus-within:border-ink",
          error ? "border-danger focus-within:border-danger" : "border-line",
        )}
      >
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="w-full min-w-0 bg-transparent text-base leading-6 outline-none placeholder:text-muted"
          {...props}
        />
        {trailing}
      </div>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}
