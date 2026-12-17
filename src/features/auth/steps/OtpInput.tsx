import { useRef } from "react";
import { cn } from "@/lib/cn";

type Props = { value: string; onChange: (code: string) => void; invalid: boolean; length?: number };

/** One box per digit. Typing moves forward, Backspace moves back, paste fills all. */
export function OtpInput({ value, onChange, invalid, length = 6 }: Props) {
  const boxes = useRef<Array<HTMLInputElement | null>>([]);
  const focus = (i: number) => boxes.current[Math.max(0, Math.min(i, length - 1))]?.focus();

  function write(index: number, typed: string) {
    const digits = typed.replace(/\D/g, "");
    if (!digits) return;
    const start = Math.min(index, value.length);
    onChange((value.slice(0, start) + digits + value.slice(start + digits.length)).slice(0, length));
    focus(start + digits.length);
  }

  return (
    <div role="group" aria-label="Verification code" className="flex justify-between gap-2">
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          ref={(el) => {
            boxes.current[i] = el;
          }}
          aria-label={`Digit ${i + 1}`}
          aria-invalid={invalid || undefined}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          value={value[i] ?? ""}
          onChange={(e) => write(i, e.target.value.slice(value[i] ? 1 : 0) || e.target.value)}
          onPaste={(e) => {
            e.preventDefault();
            write(i, e.clipboardData.getData("text"));
          }}
          onKeyDown={(e) => {
            if (e.key !== "Backspace") return;
            e.preventDefault();
            const at = value[i] ? i : i - 1;
            if (at < 0) return;
            onChange(value.slice(0, at) + value.slice(at + 1));
            focus(at);
          }}
          className={cn(
            "size-14 min-w-0 rounded-lg border text-center font-inter text-xl font-medium outline-none",
            invalid ? "border-[1.5px] border-danger text-danger" : "border-line focus:border-ink",
          )}
        />
      ))}
    </div>
  );
}
