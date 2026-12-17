import type { ReactNode } from "react";

/** Blurred landing page behind every auth card. */
/** `soft` is the sign-in screen; every later step blurs the page more. */
export function AuthLayout({ soft, children }: { soft: boolean; children: ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-[url(/images/auth-bg.png)] bg-cover bg-center" />
      <div aria-hidden className={`absolute inset-0 ${soft ? "bg-white/80 backdrop-blur-[4px]" : "bg-white/50 backdrop-blur-[18.6px]"}`} />
      <div className="relative flex min-h-screen items-center justify-center p-4">{children}</div>
    </main>
  );
}
