export type Block = { start: number; end: number };
export type Day = { name: string; on: boolean; blocks: Block[] };
export type TimeOff = { id: string; from: number; to: number; note: string };
export type Availability = {
  days: Day[];
  timeOff: TimeOff[];
  rules: { break: string; notice: string; ahead: string };
};

const h = (start: number, end: number): Block => ({ start: start * 60, end: end * 60 });
export const RECOMMENDED = { break: "15 min", notice: "24 hours", ahead: "30 days ahead" };

export const INITIAL: Availability = {
  days: [
    { name: "Monday", on: true, blocks: [h(10, 13), h(15, 18)] },
    { name: "Tuesday", on: true, blocks: [h(10, 13), h(14, 18)] },
    { name: "Wednesday", on: true, blocks: [h(10, 18)] },
    { name: "Thursday", on: true, blocks: [h(11, 13), h(14, 18)] },
    { name: "Friday", on: true, blocks: [h(10, 16)] },
    { name: "Saturday", on: true, blocks: [h(11, 14)] },
    { name: "Sunday", on: false, blocks: [] },
  ],
  timeOff: [{ id: "travel", from: 15, to: 18, note: "Travelling" }],
  rules: RECOMMENDED,
};

const meridiem = (m: number) => (m % 1440 < 720 ? "AM" : "PM");
export const formatTime = (m: number) => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, "0")} ${meridiem(m)}`;
export const formatBlock = ({ start, end }: Block) =>
  `${meridiem(start) === meridiem(end) ? formatTime(start).slice(0, -3) : formatTime(start)} – ${formatTime(end)}`;

export const overlaps = (blocks: Block[], next: Block) => blocks.some((b) => next.start < b.end && next.end > b.start);

export const sameHours = (a: Day, b: Day) =>
  a.on === b.on && a.blocks.length === b.blocks.length && a.blocks.every((x, i) => x.start === b.blocks[i].start && x.end === b.blocks[i].end);

export function setDay(state: Availability, index: number, patch: Partial<Day>): Availability {
  return { ...state, days: state.days.map((d, i) => (i === index ? { ...d, ...patch } : d)) };
}

export function addBlock(state: Availability, index: number, block: Block): Availability {
  const day = state.days[index];
  if (block.end <= block.start || overlaps(day.blocks, block)) return state;
  return setDay(state, index, { blocks: [...day.blocks, block].sort((a, b) => a.start - b.start) });
}

export function copyHours(state: Availability, from: number, to: number[]): Availability {
  const source = state.days[from];
  return { ...state, days: state.days.map((d, i) => (to.includes(i) ? { ...d, on: true, blocks: source.blocks.map((b) => ({ ...b })) } : d)) };
}

const isBlock = (b: unknown): b is Block =>
  typeof b === "object" && b !== null && typeof (b as Block).start === "number" && typeof (b as Block).end === "number" && (b as Block).end > (b as Block).start;

/** Server-side check of a saved schedule. */
export function isValidWeek(body: unknown): boolean {
  const days = (body as Availability | null)?.days;
  return Array.isArray(days) && days.length === 7 && days.every((d) => Array.isArray(d?.blocks) && d.blocks.every(isBlock));
}
