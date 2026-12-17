import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";
import { resetStore } from "@/lib/useStored";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  resetStore();
});
