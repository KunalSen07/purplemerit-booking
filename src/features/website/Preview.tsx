import type { CSSProperties, ReactNode } from "react";

/** The creator site mock from the design, drawn at its 800x763 size with Figma coordinates. */
const WIDTH = 800;

type BoxProps = { x: number; y: number; w: number; h: number; className?: string; style?: CSSProperties; children?: ReactNode };
function Box({ x, y, w, h, className = "", style, children }: BoxProps) {
  return <div className={`absolute ${className}`} style={{ left: x, top: y, width: w, height: h, ...style }}>{children}</div>;
}

type TextProps = { x: number; y: number; s: number; weight?: number; color?: string; w?: number; children: ReactNode };
function T({ x, y, s, weight = 400, color = "#353241", w, children }: TextProps) {
  return (
    <p className="absolute" style={{ left: x, top: y, width: w, fontSize: s, fontWeight: weight, color, lineHeight: 1.25, whiteSpace: w ? "normal" : "nowrap" }}>
      {children}
    </p>
  );
}

function Cta({ label, color, ...box }: { x: number; y: number; w: number; h: number; label: string; color: string }) {
  return <Box {...box} className="flex items-center justify-center rounded text-[8.8px] font-semibold text-white" style={{ background: color }}>{label}</Box>;
}

const TILE = "#d0cecb";
const HIGHLIGHTS = ["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"];

export function Preview({ color, font }: { color: string; font: string }) {
  const tiles = (rects: number[][]) => rects.map(([x, y, w, h]) => (
    <Box key={`${x}-${y}`} x={x} y={y} w={w} h={h} className="flex items-center justify-center" style={{ background: TILE }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative icon */}
      <img src="/icons/image.svg" alt="" width={10} height={10} className="opacity-60" />
    </Box>
  ));
  return (
    <section aria-label="Website preview" style={{ width: WIDTH, height: 763, fontFamily: font }} className="relative shrink-0 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
      <Box x={-1} y={-1} w={800} h={44} className="bg-chip" />
      {[16, 32, 48].map((x) => <Box key={x} x={x - 1} y={17} w={8} h={8} className="rounded-full bg-[#d1d1d1]" />)}
      <Box x={63} y={9} w={134} h={25} className="rounded-full bg-white" />
      <T x={75} y={13} s={12} color="#6c6c77">creators.app/aanya</T>
      <Box x={790} y={48} w={7} h={51} className="rounded-full bg-busy" />

      <T x={21} y={56} s={8.8} weight={600}>Home</T>
      <Box x={21} y={69} w={25} h={1} className="bg-heading" />
      <T x={63} y={56} s={8.8} weight={600} color="#5f5f69">Exclusive</T>
      <T x={656} y={61} s={8.8} weight={600}>Log In</T>
      <Cta color={color} x={694} y={52} w={45} h={27} label="Join" />
      <Box x={748} y={53} w={20} h={20} className="rounded-full bg-soft" />

      <Box x={43} y={110} w={211} h={342} className="rounded-[13px] bg-chip" />
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative preview art */}
      <img src="/images/site-hero.jpg" alt="" className="absolute top-[110px] left-[43px] h-[220px] w-[211px] rounded-[13px] object-cover" />
      <Box x={119} y={301} w={59} h={59} className="rounded-full border-2 bg-[url(/images/avatars/maya.png)] bg-cover" style={{ borderColor: color }} />
      <T x={109} y={363} s={12.1} weight={600}>Maya Chen</T>
      <T x={55} y={387} s={7.7} w={187} color="#5f5f69"><span className="block text-center">Yoga teacher &amp; wellness coach · slow living advocate. Sharing what&rsquo;s helping me build a life that feels good.</span></T>
      <Cta color={color} x={55} y={425} w={91} h={27} label="Send Enquiry" />
      <Box x={151} y={426} w={91} h={26} className="flex items-center justify-center rounded-[7px] bg-white text-[8.8px] font-semibold">Connect ⌄</Box>
      <Box x={43} y={465} w={211} h={79} className="rounded-[9px] bg-chip" />
      <T x={50} y={472} s={9.9} weight={600}>Highlights</T>
      {HIGHLIGHTS.map((label, i) => (
        <Box key={label} x={50 + i * 37.2} y={495} w={33} h={44} className="text-center text-[5.5px] font-medium text-body">
          <span className="mb-0.5 block size-[33px] rounded-[7px] bg-[url(/images/brand-mark.png)] bg-cover" />{label}
        </Box>
      ))}

      <Box x={267} y={110} w={27} h={21} className="flex items-center justify-center rounded-full bg-heading text-[7.7px] font-semibold text-white">All</Box>
      <Box x={299} y={110} w={72} h={21} className="flex items-center justify-center rounded-full border border-line text-[7.7px] font-semibold text-body">Members Only</Box>
      <Box x={377} y={110} w={42} h={21} className="flex items-center justify-center rounded-full border border-line text-[7.7px] font-semibold text-body">Public</Box>
      <T x={267} y={139} s={8.2} weight={600}>Recent</T>
      <T x={276} y={160} s={7.1} weight={600} color="#6c6c77">Pinned</T>
      <T x={304} y={161} s={7.1} color="#6c6c77">1h ago</T>
      {tiles([[267, 177, 175, 187], [443, 177, 62, 93], [507, 177, 62, 93], [443, 272, 62, 93], [507, 272, 62, 93]])}
      <Box x={507} y={272} w={62} h={93} className="flex items-center justify-center bg-black/60 text-[13px] font-semibold text-white">+3</Box>
      <T x={267} y={370} s={8.8} weight={500}>Sunday market haul + what&rsquo;s in my studio bag this week</T>
      <Box x={267} y={394} w={302} h={1} className="bg-hairline" />
      <T x={267} y={403} s={7.1} color="#6c6c77">2h ago</T>
      <T x={267} y={418} s={8.8} weight={500} w={302}>Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students&rsquo; bodies, rest is a practice not a reward, and the…</T>
      <T x={267} y={456} s={7.1} weight={600}>see more</T>
      <Box x={267} y={477} w={302} h={1} className="bg-hairline" />
      <T x={267} y={486} s={7.1} color="#6c6c77">5h ago</T>
      {tiles([[267, 501, 175, 187], [443, 501, 125, 93], [443, 595, 125, 92]])}
      <T x={267} y={696} s={8.8} weight={500}>Studio shoot</T>
      <Box x={267} y={720} w={302} h={1} className="bg-hairline" />
      <T x={267} y={729} s={7.1} color="#6c6c77">18h ago</T>

      <Box x={581} y={110} w={165} h={154} className="overflow-hidden rounded-[13px]" style={{ background: `linear-gradient(135deg, ${color}, #1b1533 75%)` }}>
        <span className="absolute -top-11 left-[88px] size-[121px] rounded-full bg-white/10" />
      </Box>
      <Box x={592} y={121} w={72} h={13} className="flex items-center justify-center rounded bg-white/15 text-[6px] font-semibold text-white">● UPCOMING EVENT</Box>
      <T x={592} y={194} s={11} weight={600} color="#fff" w={150}>Live Q&amp;A: Building a Slow Morning Routine</T>
      <Box x={592} y={234} w={65} h={19} className="flex items-center justify-center rounded-[5px] bg-white text-[7.1px] font-semibold">Set Reminder</Box>
      <Box x={653} y={268} w={9} h={3} className="bg-heading" />
      {[665, 671].map((x) => <Box key={x} x={x} y={268} w={3} h={3} className="bg-line" />)}
      <T x={581} y={285} s={9.9} weight={600}>Subscriptions</T>
      <T x={715} y={287} s={7.1} weight={600}>View all ›</T>
      {[{ y: 305, name: "Community", price: "₹199", perk: "Community posts & Lives", h: 99, cta: 366 }, { y: 411, name: "Inner Circle", price: "₹599", perk: "Everything + 1:1 access", h: 96, cta: 469 }].map((p) => (
        <div key={p.name}>
          <Box x={581} y={p.y} w={165} h={p.h} className="rounded-[9px] bg-chip" />
          <T x={593} y={p.y + 12} s={8.8} weight={600}>{p.name}</T>
          <T x={593} y={p.y + 26} s={12.1} weight={600}>{p.price} <span style={{ fontSize: 7.1, fontWeight: 400, color: "#6c6c77" }}>/mo</span></T>
          <T x={593} y={p.y + 47} s={7.1} color="#5f5f69">{p.perk}</T>
          <Cta color={color} x={593} y={p.cta - 1} w={142} h={27} label="Subscribe" />
        </div>
      ))}
    </section>
  );
}
