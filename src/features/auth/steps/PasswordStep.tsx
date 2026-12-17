"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { TextField } from "@/components/ui/TextField";
import { postJson } from "@/lib/api";
import type { Action } from "../flow";
import { useSubmit } from "../useSubmit";
import { MESSAGES, isStrongPassword } from "../validation";
import { BackCard, EmailChip } from "./BackCard";

type Props = { email: string; isNew: boolean; dispatch: (a: Action) => void; onSignedIn: () => void };

export function PasswordStep({ email, isNew, dispatch, onSignedIn }: Props) {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const { error, setError, busy, submit } = useSubmit(async () => {
    if (isNew) {
      if (!isStrongPassword(password)) return MESSAGES.weakPassword;
      await postJson("/api/auth/signup", { email, password });
      dispatch({ type: "verified" });
    } else {
      await postJson("/api/auth/login", { email, password });
      onSignedIn();
    }
  });
  const title = isNew ? "Create a password" : "Enter your password";
  const back = () => dispatch({ type: "back" });

  return (
    <BackCard onBack={back} onSubmit={submit}>
      <EmailChip email={email} onEdit={back} />
      <Heading title={title}>
        {isNew ? "You're creating a new Creators.app account." : "Welcome back! Enter your password to continue."}
      </Heading>
      <div className="flex flex-col gap-2">
        <TextField
          label={title}
          placeholder={title}
          type={visible ? "text" : "password"}
          autoComplete={isNew ? "new-password" : "current-password"}
          value={password}
          error={error}
          onChange={(e) => {
            setPassword(e.target.value);
            setError(null);
          }}
          trailing={
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              aria-label={visible ? "Hide password" : "Show password"}
              className="cursor-pointer"
            >
              <Icon name="eye" size={20} />
            </button>
          }
        />
        {isNew ? (
          !error && <p className="font-inter text-xs leading-[15px] text-muted">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>
        ) : (
          <button type="button" onClick={() => dispatch({ type: "forgot" })} className="cursor-pointer self-end text-base leading-6 font-semibold text-ink">
            Forgot password?
          </button>
        )}
      </div>
      <Button type="submit" disabled={!password || busy}>
        {isNew ? "Create Account" : "Log In"}
      </Button>
    </BackCard>
  );
}
