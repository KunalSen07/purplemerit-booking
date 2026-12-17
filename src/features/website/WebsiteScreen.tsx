"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { Preview } from "./Preview";

const COLORS = [["Purple", "#592eff"], ["Charcoal", "#000000"], ["Orange", "#ff4d00"], ["Red", "#e5261f"]];
const FONTS = [["Geist", "var(--font-geist)"], ["Figtree", "Figtree, var(--font-geist)"], ["DM Sans", "'DM Sans', var(--font-inter-face)"], ["Urbanist", "Urbanist, var(--font-manrope-face)"]];
const PERKS = [["images", "Post exclusive content for your subscribers"], ["creditcard", "Sell memberships & one-off unlocks"], ["linksimple", "Replace every other bio link with this one"]];
const card = "rounded-2xl border border-line bg-white p-7 shadow-[0_4px_16px_rgba(0,0,0,0.04)]";

export function WebsiteScreen() {
  const [color, setColor] = useState(COLORS[0][1]);
  const [font, setFont] = useState(FONTS[0][0]);
  return (
    <main className="mx-auto flex max-w-[1440px] flex-col gap-[42px] px-12 pt-10 pb-10 font-inter">
      <header className="flex flex-col gap-1 text-center">
        <h1 className="text-3xl leading-9 font-bold">Here&rsquo;s your website</h1>
        <p className="text-[15px] leading-[18px] text-body">Preview and customize the look — you can always change this later.</p>
      </header>
      <div className="flex flex-col gap-[23px] lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 overflow-x-auto"><Preview color={color} font={FONTS.find((f) => f[0] === font)![1]} /></div>
        <div className="flex w-full flex-col gap-[13px] pt-1 lg:w-[512px]">
          <section className={cn(card, "flex min-h-[574px] flex-col gap-6")}>
            <div><h2 className="text-lg font-bold">Make it yours</h2><p className="mt-3 text-[13px] text-body">Pick a look for your site. You can change this anytime.</p></div>
            <fieldset>
              <legend className="mb-3 text-[13px] text-body">Color</legend>
              <div className="flex gap-6">
                {COLORS.map(([name, hex]) => (
                  <button key={name} type="button" aria-pressed={color === hex} onClick={() => setColor(hex)} className="flex cursor-pointer flex-col items-center gap-2 text-[11px] text-body">
                    <span style={{ background: hex }} className={cn("size-12 rounded-full border-4 border-white", color === hex && "outline-2 outline-ink")} />{name}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-3 text-[13px] text-body">Font</legend>
              {FONTS.map(([name, family]) => (
                <button key={name} type="button" aria-pressed={font === name} onClick={() => setFont(name)} style={{ fontFamily: family }} className={cn("flex cursor-pointer items-center h-11 gap-3 rounded-[10px] bg-chip px-3.5 text-[13px]", font === name ? "border-[1.5px] border-ink" : "border border-line")}>
                  <b>Aa</b> {name}
                </button>
              ))}
            </fieldset>
          </section>
          <ul className={cn(card, "flex min-h-[172px] flex-col gap-[21px] text-[15px] text-body")}>
            {PERKS.map(([icon, text]) => <li key={icon} className="flex items-center gap-3"><Icon name={icon} />{text}</li>)}
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap gap-[17px]">
        <Link href="/bookings?intro" style={{ background: color }} className="flex h-16 items-center rounded-lg px-[21px] text-base font-medium text-white">Complete Building the Website</Link>
        <Link href="/bookings" className="flex h-16 items-center rounded-lg border border-line bg-soft px-[38px] text-base">Skip to Dashboard</Link>
      </div>
    </main>
  );
}
