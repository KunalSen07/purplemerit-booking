"use client";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { TextField } from "@/components/ui/TextField";
import { ApiError, postJson } from "@/lib/api";
import { cn } from "@/lib/cn";
import { usePhoto } from "../usePhoto";
import { MESSAGES } from "../validation";
import { CropDialog, UploadFailed } from "./CropDialog";

export function ProfileStep({ onDone }: { onDone: () => void }) {
  const [form, setForm] = useState({ first: "", last: "", username: "" });
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const { photo, saved, error: photoProblem, setError: setPhotoProblem, pick, cancel, save } = usePhoto();

  const update = (key: keyof typeof form) => (value: string) => setForm((f) => ({ ...f, [key]: value }));
  const complete = form.first.trim() && form.last.trim() && form.username;

  function setUsername(value: string) {
    update("username")(value.toLowerCase());
    setUsernameError(null);
    setSuggestions([]);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!saved) return setPhotoProblem(MESSAGES.photoRequired);
    setBusy(true);
    try {
      await postJson("/api/auth/username", { username: form.username });
      onDone();
    } catch (cause) {
      if (!(cause instanceof ApiError)) throw cause;
      setUsernameError(cause.message);
      const list = cause.data.suggestions;
      setSuggestions(Array.isArray(list) ? list.filter((x) => typeof x === "string") : []);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className="flex w-full max-w-[440px] flex-col items-center gap-6 rounded-2xl border border-line bg-white px-10 py-12 font-inter shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
    >
      <h1 className="text-[28px] leading-[34px] font-bold">Complete your profile</h1>
      <p className="text-sm leading-[17px] text-body">This is how fans will see you.</p>

      <div className="flex flex-col items-center gap-3">
        <button type="button" onClick={() => fileInput.current?.click()} aria-label="Upload photo" className="relative cursor-pointer">
          <span
            className={cn("block size-[90px] rounded-full bg-[#d9d9d9] bg-cover", photoProblem && "border border-danger")}
            style={saved ? { backgroundImage: `url(${saved})` } : undefined}
          />
          {!saved && (
            <svg aria-hidden viewBox="0 0 45 45" className="absolute inset-0 m-auto size-[45px] fill-none stroke-[#808080] stroke-[3.75]" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="22.5" cy="13" r="7.5" />
              <path d="M37.5 39v-4a7.5 7.5 0 0 0-7.5-7.5H15A7.5 7.5 0 0 0 7.5 35v4" />
            </svg>
          )}
          {!saved && (
            <span aria-hidden className="absolute right-0 bottom-0 flex size-[22px] items-center justify-center rounded-full bg-heading text-sm font-bold text-white">+</span>
          )}
        </button>
        {saved && (
          <button type="button" onClick={() => fileInput.current?.click()} className="cursor-pointer text-[13px] leading-4 font-medium text-body">
            Replace Photo
          </button>
        )}
        <input
          ref={fileInput}
          type="file"
          accept="image/png,image/jpeg"
          aria-label="Profile photo file"
          className="hidden"
          onChange={(e) => {
            pick(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>
      {photoProblem && <FieldError>{photoProblem}</FieldError>}

      <div className="grid w-full grid-cols-2 gap-3">
        <TextField label="First Name" showLabel placeholder="First name" autoComplete="given-name" value={form.first} onChange={(e) => update("first")(e.target.value)} />
        <TextField label="Last Name" showLabel placeholder="Last name" autoComplete="family-name" value={form.last} onChange={(e) => update("last")(e.target.value)} />
      </div>
      <div className="flex w-full flex-col gap-1.5">
        <TextField label="Username" showLabel placeholder="Choose a username" autoComplete="username" value={form.username} error={usernameError} onChange={(e) => setUsername(e.target.value)} />
        {suggestions.length > 0 && (
          <div className="flex items-center gap-2 text-xs text-[#73737a]">
            Try:
            {suggestions.map((s) => (
              <button key={s} type="button" onClick={() => setUsername(s)} className="cursor-pointer rounded-full bg-chip px-2.5 py-0.5 text-[#17171c]">
                {s}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="text-xs leading-[15px] text-muted">creators.app/{form.username || "username"}</p>
      <Button
        type="submit"
        variant={saved && !usernameError ? "accent" : "primary"}
        disabled={!complete || busy}
        className={cn("w-full font-medium", photoProblem && "bg-busy!")}
      >
        Continue
      </Button>

      {photo.status === "cropping" && <CropDialog image={photo.image} src={photo.src} onCancel={cancel} onSave={save} />}
      {photo.status === "failed" && (
        <UploadFailed
          onCancel={cancel}
          onRetry={() => {
            cancel();
            fileInput.current?.click();
          }}
        />
      )}
    </form>
  );
}
