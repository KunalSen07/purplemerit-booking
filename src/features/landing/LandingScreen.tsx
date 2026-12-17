import Link from "next/link";

const NAV = ["Nav 1", "Nav 2", "Nav 3", "Nav 4"];
const button = "flex items-center rounded px-6 text-sm leading-[17px]";

/** The lo-fi landing page from the design. Its sign-in actions open /login; the nav items are placeholders. */
export function LandingScreen() {
  return (
    <div className="flex min-h-dvh flex-col bg-lofi-page font-inter">
      <header className="flex h-[65px] shrink-0 items-center bg-lofi-bar px-6">
        <span aria-label="Creators.app" role="img" className="h-6 w-[110px] bg-lofi-logo" />
        <ul className="ml-[282px] hidden gap-8 bg-white text-sm leading-[17px] text-lofi-text lg:flex">
          {NAV.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <nav aria-label="Account" className="ml-auto flex items-center gap-6 text-sm leading-[17px]">
          <Link href="/login" className="text-[#000100]">Sign In</Link>
          <Link href="/login" className="flex h-[33px] items-center rounded bg-lofi-dark px-4 text-white">Join as a Creator</Link>
        </nav>
      </header>
      <main className="flex flex-1 flex-col items-center gap-5 px-6 pt-24 pb-24 text-center">
        <p className="text-xs leading-[15px] tracking-[1.2px] text-lofi-faint">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="max-w-[760px] text-5xl leading-[58px] font-bold text-lofi-heading">Lo-Fi Dummy Headline Goes Here</h1>
        <p className="max-w-[560px] text-lg leading-[22px] text-lofi-text">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.
        </p>
        <div className="flex gap-3">
          <Link href="/login" className={`${button} h-[41px] bg-lofi-button text-white`}>Get Started</Link>
          <a href="#preview" className={`${button} h-[43px] border border-lofi-line text-lofi-button`}>Learn More</a>
        </div>
        <div id="preview" role="img" aria-label="Product preview placeholder" className="flex aspect-[1000/460] w-full max-w-[1000px] items-center justify-center bg-lofi-block text-sm leading-[17px] text-lofi-faint">
          IMAGE PLACEHOLDER
        </div>
      </main>
    </div>
  );
}
