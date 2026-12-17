"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { Heading } from "@/components/ui/Heading";
import { postJson } from "@/lib/api";
import type { Action } from "../flow";
import { useSubmit } from "../useSubmit";
import { BackCard } from "./BackCard";
import { OtpInput } from "./OtpInput";

const WAIT_SECONDS = 30;

export function OtpStep({ phone, dispatch }: { phone: string; dispatch: (a: Action) => void }) {
  const [code, setCode] = useState("");
  const [left, setLeft] = useState(WAIT_SECONDS);
  const { error, setError, busy, submit } = useSubmit(async () => {
    await postJson("/api/auth/otp-verify", { phone, code });
    dispatch({ type: "verified" });
  });
  const resend = useSubmit(async () => {
    await postJson("/api/auth/otp-send", { phone });
    setLeft(WAIT_SECONDS);
  });

  useEffect(() => {
    if (left === 0) return;
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
  }, [left]);

  const message = error ?? resend.error;

  return (
    <BackCard onBack={() => dispatch({ type: "back" })} onSubmit={submit}>
      <Heading title="Enter verification code">We sent a 6-digit code to {phone}.</Heading>
      <OtpInput
        value={code}
        invalid={Boolean(error)}
        onChange={(next) => {
          setCode(next);
          setError(null);
        }}
      />
      {message && <FieldError>{message}</FieldError>}
      <p className="flex justify-center gap-1 text-xs leading-4 text-body">
        Didn&apos;t get a code?
        {left > 0 ? (
          <span className="text-heading">Resend in 00:{String(left).padStart(2, "0")}</span>
        ) : (
          <button type="button" onClick={() => resend.submit()} className="cursor-pointer font-semibold text-heading">
            Resend code
          </button>
        )}
      </p>
      <Button type="submit" disabled={code.length < 6 || busy}>
        Verify
      </Button>
    </BackCard>
  );
}
