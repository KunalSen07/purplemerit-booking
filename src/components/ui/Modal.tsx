"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Native modal dialog: focus trap and Escape come from the browser. */
type Props = { label: string; onClose: () => void; className?: string; scrim?: string; children: ReactNode };

export function Modal({ label, onClose, className, scrim = "backdrop:bg-black/40", children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || dialog.open) return;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute("open", "");
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className={cn("m-auto max-h-[calc(100dvh-2rem)] max-w-[calc(100%-2rem)] bg-white text-heading shadow-[0_8px_24px_rgba(0,0,0,0.2)] outline-none", scrim, className)}
    >
      {children}
    </dialog>
  );
}
