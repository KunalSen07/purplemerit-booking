"use client";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { Heading } from "@/components/ui/Heading";
import { postJson } from "@/lib/api";
import type { Action } from "../flow";
import { useSubmit } from "../useSubmit";
import { BackCard, EmailChip } from "./BackCard";

export function ResetStep({ email, sent, dispatch }: { email: string; sent: boolean; dispatch: (a: Action) => void }) {
  const { error, busy, submit } = useSubmit(async () => {
    if (sent) return dispatch({ type: "back" });
    await postJson("/api/auth/reset", { email });
    dispatch({ type: "sent" });
  });
  const resend = useSubmit(async () => {
    await postJson("/api/auth/reset", { email });
  });

  return (
    <BackCard onBack={() => dispatch({ type: "back" })} onSubmit={submit}>
      <EmailChip email={email} onEdit={() => dispatch({ type: "method", method: "email" })} />
      <Heading title={sent ? "Check your inbox" : "Reset your password"}>
        {sent ? `We've sent a password reset link to ${email}.` : "We'll send a reset link to the email above."}
      </Heading>
      {(error ?? resend.error) && <FieldError>{error ?? resend.error}</FieldError>}
      <Button type="submit" disabled={busy}>
        {sent ? "Back to Log In" : "Send Reset Link"}
      </Button>
      {sent && (
        <button type="button" disabled={resend.busy} onClick={() => resend.submit()} className="cursor-pointer self-start font-inter text-[13px] leading-4 text-muted">
          Didn&apos;t get it? Resend link
        </button>
      )}
    </BackCard>
  );
}
