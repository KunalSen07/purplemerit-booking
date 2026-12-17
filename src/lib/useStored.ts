import { useState, type SetStateAction } from "react";

/** Values kept while the app is open, so pages see each other's changes. A reload resets them. */
const store = new Map<string, unknown>();

export const resetStore = () => store.clear();

/** Like useState, but the value survives moving between pages. */
export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => (store.has(key) ? (store.get(key) as T) : initial));
  function set(action: SetStateAction<T>) {
    const previous = store.has(key) ? (store.get(key) as T) : initial;
    const next = typeof action === "function" ? (action as (p: T) => T)(previous) : action;
    store.set(key, next);
    setValue(next);
  }
  return [value, set] as const;
}
