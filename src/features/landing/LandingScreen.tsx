import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

const FEATURES = [
  {
    icon: "videocamera",
    title: "Paid 1:1 calls",
    text: "Fans and brands request a video or voice call. You accept or decline each one, and declined requests are refunded automatically.",
  },
  {
    icon: "calendar",
    title: "Your hours, your rules",
    text: "Set weekly hours, copy them to other days and block out time off. People can only book when you are free.",
  },
  {
    icon: "globe",
    title: "A website in minutes",
    text: "Pick a colour and a font, and share one link for your calls, posts and brand work.",
  },
];

const button = "flex items-center rounded px-6 text-sm leading-[17px]";

/**
 * Landing page. Layout follows the lo-fi frame in the design (1:1604); its placeholder
 * copy, nav items and image are replaced with real product content.
 */
export function LandingScreen() {
  return (
    <div className="flex min-h-dvh flex-col bg-lofi-page font-inter">
      <header className="flex h-[65px] shrink-0 items-center bg-lofi-bar px-6">
        <Link href="/" className="flex items-center gap-2 font-sans text-base leading-6 font-semibold text-ink">
          <span aria-hidden className="size-6 rounded-md bg-ink" /> Creators.app
        </Link>
        <nav aria-label="Account" className="ml-auto flex items-center gap-4 text-sm leading-[17px] whitespace-nowrap sm:gap-6">
          <Link href="/login" className="text-[#000100]">Sign In</Link>
          <Link href="/login" className="flex h-[33px] items-center rounded bg-lofi-dark px-3 text-white sm:px-4">Join as a Creator</Link>
        </nav>
      </header>

      <main className="flex flex-1 flex-col items-center gap-5 px-6 pt-16 pb-24 text-center md:pt-24">
        <p className="text-xs leading-[15px] tracking-[1.2px] text-lofi-faint">FOR CREATORS</p>
        <h1 className="max-w-[760px] text-[34px] leading-[42px] font-bold text-lofi-heading md:text-5xl md:leading-[58px]">Get paid for your time with fans and brands</h1>
        <p className="max-w-[560px] text-base leading-[22px] text-lofi-text md:text-lg">
          Creators.app gives you a website, a booking page and one place to manage paid video and voice calls.
        </p>
        <div className="flex gap-3">
          <Link href="/login" className={`${button} h-[41px] bg-lofi-button text-white`}>Get Started</Link>
          <a href="#features" className={`${button} h-[43px] border border-lofi-line text-lofi-button`}>Learn More</a>
        </div>

        <Image
          src="/images/landing-preview.png"
          width={2880}
          height={1324}
          preload
          sizes="(max-width: 1048px) 100vw, 1000px"
          alt="The Creators.app Bookings page: call requests from Priya and Rohan, booking totals and the next call with Kabir"
          className="w-full max-w-[1000px] rounded-xl border border-line shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
        />

        <section id="features" aria-label="What you get" className="mt-16 grid w-full max-w-[1000px] scroll-mt-8 gap-6 text-left md:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex flex-col gap-2 rounded-xl border border-line bg-white p-6">
              <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-lofi-bar">
                <Icon name={f.icon} size={20} />
              </span>
              <h2 className="text-base leading-6 font-semibold text-lofi-heading">{f.title}</h2>
              <p className="text-sm leading-[21px] text-lofi-text">{f.text}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
