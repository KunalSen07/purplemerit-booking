import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

const cta = "inline-flex items-center gap-2 font-semibold";

/** First-time view, before any booking exists. */
export function Intro() {
  return (
    <div className="flex flex-col gap-5 px-10 pt-10 pb-12">
      <div className="flex flex-col gap-1">
        <h1 className="text-[28px] leading-9 font-semibold text-ink">Bookings</h1>
        <p className="text-sm text-body">Get booked for 1:1 calls by fans and brands.</p>
      </div>
      <section className="relative flex min-h-[404px] flex-col gap-[18px] overflow-hidden rounded-3xl bg-ink px-14 py-[52px] text-white">
        <p className="text-xs leading-4 font-semibold tracking-[2px] text-[#aaa8b4]">BOOKINGS · 1:1 CALLS</p>
        <h2 className="text-4xl leading-[46px] font-semibold">Get paid for your time,<br />and let brands come to you</h2>
        <p className="max-w-[520px] text-base leading-[25px] text-[#c8c7d0]">Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.</p>
        <Link href="/bookings/availability" className={`${cta} h-12 self-start rounded-xl bg-white px-[22px] text-[15px] text-ink`}>Set up bookings <Icon name="arrowupright" /></Link>
        <p className="text-[13px] text-[#9695a0]">Takes about 3 minutes. Nothing goes live until you share your link.</p>
        <div aria-hidden className="absolute top-0 right-0 hidden h-full w-[420px] xl:block">
          {[420, 300, 180].map((d) => <span key={d} style={{ width: d, height: d, left: 210 - d / 2, top: 202 - d / 2 }} className="absolute rounded-full border-[1.5px] border-white/10" />)}
          <div className="absolute top-[122px] left-14 w-[265px] rotate-3 rounded-[14px] bg-white p-4 text-ink shadow-lg">
            <p className="flex justify-between text-[13px] font-semibold">Priya Sharma <span>₹1,500</span></p>
            <p className="mb-2.5 text-[11px] text-body">Video · 30 min · Thu 4:00 PM</p>
            <p className="flex gap-1.5 text-center text-[13px] font-semibold"><span className="flex-1 rounded-[10px] border border-line py-2">Decline</span><span className="flex-1 rounded-[10px] bg-ink py-2 text-white">Accept</span></p>
          </div>
          <p className="absolute top-[262px] left-[170px] flex gap-1.5 rounded-full bg-white px-2.5 py-1.5 text-[11px] font-semibold text-ink"><Icon name="handshake" size={12} /> Nike wants a collab call</p>
        </div>
      </section>
      <section className="rounded-[20px] border border-line">
        <p className="border-b border-line px-7 py-[18px] text-xs leading-4 font-semibold tracking-[1.6px] text-body">GET STARTED · 2 STEPS + 2 s OPTIONAL</p>
        <div className="grid md:grid-cols-2 md:divide-x md:divide-line">
          {[
            ["1", "Set your hours & prices", "Pick when people can book you and what each call costs — all on one page."],
            ["2", "Let AI take brand calls", "Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary."],
          ].map(([n, title, text]) => (
            <div key={n} className="flex flex-col items-start gap-2.5 px-7 pt-6 pb-7">
              <span className="flex size-[30px] items-center justify-center rounded-lg bg-panel text-[13px] font-semibold">{n}</span>
              <h3 className="text-[17px] leading-[22px] font-semibold text-ink">{title}</h3>
              <p className="text-sm leading-[21px] text-body">{text}</p>
              {n === "1" && <Link href="/bookings/availability" className={`${cta} h-[33px] rounded-[10px] bg-ink px-3.5 text-[13px] text-white`}><Icon name="calendar" size={14} className="invert" />Set hours &amp; prices</Link>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
