import { useState, type FormEvent } from "react";
import { ApiError } from "@/lib/api";

/** Shared submit state: blocks double submits. The task returns a message to show a validation error. */
export function useSubmit(task: () => Promise<string | void>) {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event?: FormEvent) {
    event?.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      setError((await task()) ?? null);
    } catch (cause) {
      if (!(cause instanceof ApiError)) throw cause;
      setError(cause.message);
    } finally {
      setBusy(false);
    }
  }

  return { error, setError, busy, submit };
}
