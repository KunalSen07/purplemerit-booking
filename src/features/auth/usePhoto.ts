import { useState } from "react";
import { photoError } from "./validation";

export type Photo =
  | { status: "empty" }
  | { status: "cropping"; src: string; image: HTMLImageElement }
  | { status: "failed" }
  | { status: "ready"; dataUrl: string };

export function usePhoto() {
  const [photo, setPhoto] = useState<Photo>({ status: "empty" });
  const [saved, setSaved] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function pick(file: File | undefined) {
    if (!file) return;
    const problem = photoError(file);
    setError(problem);
    if (problem) return;
    const src = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => setPhoto({ status: "cropping", src, image });
    image.onerror = () => setPhoto({ status: "failed" });
    image.src = src;
  }

  return {
    photo,
    saved,
    error,
    setError,
    pick,
    cancel: () => setPhoto({ status: "empty" }),
    save(dataUrl: string) {
      setSaved(dataUrl);
      setPhoto({ status: "ready", dataUrl });
    },
  };
}
