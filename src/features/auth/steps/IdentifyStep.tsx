"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { TextField } from "@/components/ui/TextField";
import { postJson } from "@/lib/api";
import type { Action, Method } from "../flow";
import { useSubmit } from "../useSubmit";
import { MESSAGES, isEmail, isPhone } from "../validation";

const copy = {
  email: { label: "Email", toggle: "Use Mobile Number", icon: "devicemobile", placeholder: "you@email.com", cta: "Continue with Email", type: "email", other: "phone" },
  phone: { label: "Mobile number", toggle: "Use Email", icon: "envelope", placeholder: "+91 00000 00000", cta: "Send Code", type: "tel", other: "email" },
} as const;

export function IdentifyStep({ method, dispatch }: { method: Method; dispatch: (a: Action) => void }) {
  const [value, setValue] = useState("");
  const c = copy[method];
  const { error, setError, busy, submit } = useSubmit(async () => {
    const input = value.trim();
    if (method === "email") {
      if (!isEmail(input)) return MESSAGES.email;
      const { exists } = await postJson<{ exists: boolean }>("/api/auth/check", { email: input });
      dispatch({ type: "email", email: input, exists });
    } else {
      if (!isPhone(input)) return MESSAGES.phone;
      await postJson("/api/auth/otp-send", { phone: input });
      dispatch({ type: "phone", phone: input });
    }
  });

  return (
    <div className="w-full max-w-[560px] rounded-3xl border border-line bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
      <form noValidate onSubmit={submit} className="flex flex-col gap-6 px-12 pt-12 pb-8">
        {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size brand mark */}
        <img src="/images/brand-mark.png" alt="Creators.app logo" width={72} height={72} className="self-center rounded-full" />
        <div className="flex flex-col gap-1 text-center">
          <h1 className="text-xl leading-7 font-semibold">Welcome to Creators.app</h1>
          <p className="text-base leading-6 text-body">Please sign in or sign up below.</p>
        </div>
        <div className="flex justify-between text-base leading-6 font-semibold">
          <span aria-hidden>{c.label}</span>
          <button
            type="button"
            onClick={() => dispatch({ type: "method", method: c.other })}
            className="flex cursor-pointer items-center gap-1.5 text-body"
          >
            <Icon name={c.icon} />
            {c.toggle}
          </button>
        </div>
        <TextField
          label={c.label}
          className="gap-6"
          type={c.type}
          autoComplete={c.type}
          placeholder={c.placeholder}
          value={value}
          error={error}
          onChange={(e) => {
            setValue(e.target.value);
            setError(null);
          }}
        />
        <Button type="submit" disabled={!value.trim() || busy}>
          {c.cta}
        </Button>
      </form>
      {method === "email" && (
        <div className="flex flex-col gap-3 border-t border-hairline px-12 pt-8 pb-12">
          {/* Visual only: real OAuth needs provider keys */}
          <Button variant="social">
            <Icon name="google" size={20} /> Sign in with Google
          </Button>
          <Button variant="social">
            <Icon name="apple" size={20} /> Sign in with Apple
          </Button>
        </div>
      )}
    </div>
  );
}
