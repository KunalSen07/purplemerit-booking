"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { postJson } from "@/lib/api";
import { cn } from "@/lib/cn";
import { resetStore } from "@/lib/useStored";

/** An item without `href` has no page in the design yet. */
type Item = { label: string; icon: string; href?: string; badge?: number };
const groups: Array<[string, Item[]]> = [
  ["OVERVIEW", [
    { label: "Home", icon: "house", href: "/home" },
    { label: "Bookings", icon: "calendar", href: "/bookings" },
    { label: "Messages", icon: "chatcircledots" },
    { label: "Analytics", icon: "chartbar" },
  ]],
  ["MAIN", [
    { label: "Brands & Work", icon: "handshake", badge: 3 },
    { label: "DM Automation", icon: "lightning" },
    { label: "Scheduling Posts", icon: "images" },
  ]],
  ["MORE", [{ label: "Wallet & Earnings", icon: "wallet" }, { label: "Learn & Earn", icon: "bookopen" }]],
];

const row = "flex w-full items-center gap-2.5 rounded-lg border px-2.5 text-base leading-6";

function Profile({ initials }: { initials: string }) {
  return <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2b2b2b] font-manrope text-xs font-semibold text-white">{initials}</span>;
}

/** Account block from the design. It opens a small menu with "Log out", which the design does not draw. */
function Account() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function logOut() {
    setBusy(true);
    await postJson("/api/auth/logout", {}).catch(() => null);
    resetStore(); // the next person to sign in starts from the original data
    router.push("/");
  }
  return (
    <div className="relative mt-auto shrink-0">
      {open && (
        <div role="menu" aria-label="Account" className="absolute inset-x-0 bottom-full mb-2 rounded-xl border border-line bg-white p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
          <button type="button" role="menuitem" disabled={busy} onClick={logOut} className="w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-medium text-danger hover:bg-panel disabled:cursor-wait">
            {busy ? "Logging out…" : "Log out"}
          </button>
        </div>
      )}
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-[63px] w-full cursor-pointer items-center gap-3 rounded-xl border border-line bg-white px-2.5 text-left font-manrope"
      >
        <Profile initials="KD" />
        <span className="min-w-0 flex-1">
          <span className="block text-sm leading-6 font-semibold">Karina Dang</span>
          <span className="block truncate text-[11px] leading-4 text-muted">karinadang.design@gmail.com</span>
        </span>
        <span className="flex flex-col gap-px">
          <Icon name="caretdown" className="rotate-180" />
          <Icon name="caretdown" />
        </span>
      </button>
    </div>
  );
}

/** `onNavigate` may return false to stop leaving a page with unsaved changes. */
export function Sidebar({ active, onNavigate }: { active: string; onNavigate?: (href: string) => boolean }) {
  return (
    <aside className="sticky top-0 hidden h-dvh w-[266px] shrink-0 flex-col gap-5 overflow-y-auto border-r border-line bg-panel px-5 py-6 lg:flex">
      <div className="flex items-center gap-2 text-base leading-6 font-semibold">
        <span className="size-6 rounded-md bg-ink" /> Creators.app
      </div>
      <div className="flex flex-col gap-2">
        <p className="pt-1 pb-1.5 text-xs leading-4 text-muted">YOUR WEBSITE</p>
        <Link href="/welcome" className="flex h-14 items-center gap-2.5 rounded-xl border border-line bg-white px-[11px] font-manrope text-[13px] font-medium">
          <Profile initials="AK" />
          <span className="flex-1">creators.app/aanya</span>
          <Icon name="caretright" />
        </Link>
      </div>
      <nav aria-label="Main" className="flex flex-col gap-5">
        {groups.map(([title, items]) => (
          <div key={title} className="flex flex-col gap-0.5">
            <p className="px-2.5 pt-1 pb-1.5 text-xs leading-4 text-muted">{title}</p>
            {items.map((item) => {
              const icon = <Icon name={item.icon} />;
              const badge = item.badge && <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#e5484d] text-xs text-white">{item.badge}</span>;
              const current = item.label === active;
              const { href } = item;
              if (!href) {
                return (
                  <span key={item.label} aria-disabled="true" className={cn(row, "h-[42px] cursor-not-allowed border-transparent")}>
                    {icon}
                    <span className="flex flex-1 flex-col">
                      <span className="leading-5">{item.label}</span>
                      <span className="text-[10px] leading-3 font-medium text-faint">Coming soon</span>
                    </span>
                    {badge}
                  </span>
                );
              }
              return (
                <Link
                  key={item.label}
                  href={href}
                  aria-current={current ? "page" : undefined}
                  onClick={(e) => {
                    if (onNavigate && !onNavigate(href)) e.preventDefault();
                  }}
                  className={cn(row, current ? "h-11 border-line bg-white" : "h-[42px] border-transparent hover:bg-white/70")}
                >
                  {icon}
                  <span className="flex-1">{item.label}</span>
                  {badge}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <Account />
    </aside>
  );
}
