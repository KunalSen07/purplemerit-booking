"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { useStored } from "@/lib/useStored";
import { REQUESTS, UPCOMING } from "@/server/bookings";
import { INITIAL, formatBlock } from "../availability/model";
import { Sidebar } from "./Sidebar";

function Card({ title, href, action, children }: { title: string; href: string; action: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="flex flex-col gap-3 rounded-[14px] border border-line p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[15px] leading-5 font-semibold text-ink">{title}</h2>
        <Link href={href} className="flex items-center gap-1 text-[13px] font-semibold text-ink">
          {action} <Icon name="caretright" size={12} />
        </Link>
      </div>
      {children}
    </section>
  );
}

function Person({ id, name, detail, price }: { id: string; name: string; detail: string; price: string }) {
  return (
    <li className="flex items-center gap-3 py-3">
      <Avatar name={name} size={32} src={`/images/avatars/${id}.png`} />
      <div className="min-w-0 flex-1">
        <p className="text-sm leading-[18px] font-semibold text-ink">{name}</p>
        <p className="truncate text-[13px] leading-[17px] text-body">{detail}</p>
      </div>
      <p className="text-sm font-semibold text-ink">{price}</p>
    </li>
  );
}

const minutesOpen = (days: typeof INITIAL.days) =>
  days.filter((d) => d.on).flatMap((d) => d.blocks).reduce((sum, b) => sum + b.end - b.start, 0);

/** Overview built from the same mock data as the other pages. The design has no frame for it. */
export function Dashboard() {
  const [status] = useStored<Record<string, "accept" | "decline">>("requests", {});
  const [upcoming] = useStored("upcoming", UPCOMING);
  const [availability] = useStored("availability", INITIAL);
  const pending = REQUESTS.filter((r) => !status[r.id]);
  const next = upcoming[0];

  const stats = [
    ["bell", "Needs your response", String(pending.length)],
    ["videocamera", "Upcoming calls", String(upcoming.length)],
    ["wallet", "Earned from calls · Oct", "₹24,300"],
    ["clock", "Open hours per week", `${minutesOpen(availability.days) / 60}h`],
  ];

  return (
    <div className="flex min-h-dvh">
      <Sidebar active="Home" />
      <main className="flex min-w-0 flex-1 flex-col gap-6 px-10 pt-8 pb-12">
        <header className="flex flex-col gap-1.5">
          <h1 className="text-2xl leading-[31px] font-semibold text-ink">Good afternoon, Aanya</h1>
          <p className="text-sm leading-[18px] text-body">Here&rsquo;s what&rsquo;s happening with your page today.</p>
        </header>

        <dl className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          {stats.map(([icon, label, value]) => (
            <div key={label} className="flex flex-col gap-2 rounded-[14px] border border-line p-5">
              <dt className="flex items-center gap-2 text-[13px] text-body"><Icon name={icon} size={14} />{label}</dt>
              <dd className="text-2xl font-semibold text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <Card title="Requests waiting" href="/bookings" action="Respond">
              {pending.length === 0 ? <p className="text-sm text-body">You&rsquo;re all caught up.</p> : (
                <ul className="divide-y divide-line">
                  {pending.map((r) => <Person key={r.id} id={r.id} name={r.name} detail={`${r.when} · ${r.kind}`} price={r.price} />)}
                </ul>
              )}
            </Card>
            <Card title="Upcoming calls" href="/bookings" action="View all">
              {upcoming.length === 0 ? <p className="text-sm text-body">No upcoming calls.</p> : (
                <ul className="divide-y divide-line">
                  {upcoming.map((c) => <Person key={c.id} id={c.id} name={c.name} detail={`${c.day === "TODAY" ? "Today" : `${c.day} ${c.date}`} · ${c.time} · ${c.kind}`} price={c.price} />)}
                </ul>
              )}
            </Card>
          </div>

          <div className="flex w-full flex-col gap-4 xl:w-[360px] xl:shrink-0">
            {next && (
              <section aria-label="Next call" className="flex flex-col gap-2 rounded-[14px] bg-ink p-5 text-white">
                <p className="text-xs text-[#c8c7d0]">Next call</p>
                <p className="text-lg font-semibold">{next.name}</p>
                <p className="text-xs text-[#c8c7d0]">{next.time} · {next.kind} · {next.minutes} min</p>
                <Link href="/bookings" className="mt-2 rounded-[10px] bg-white py-2 text-center text-[13px] font-semibold text-ink">Open bookings</Link>
              </section>
            )}
            <Card title="Availability" href="/bookings/availability" action="Edit">
              <ul className="flex flex-col gap-1.5 text-[13px]">
                {availability.days.map((d) => (
                  <li key={d.name} className="flex justify-between gap-3">
                    <span className="font-medium">{d.name.slice(0, 3)}</span>
                    <span className="text-right text-body">{d.on && d.blocks.length ? d.blocks.map(formatBlock).join(", ") : "Unavailable"}</span>
                  </li>
                ))}
              </ul>
            </Card>
            <Card title="Your website" href="/welcome" action="Customize">
              <p className="text-[13px] text-body">creators.app/aanya</p>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
