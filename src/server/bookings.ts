/** Mock booking data and rules. */
export type Request = {
  id: string; name: string; handle: string; note: string; kind: "Video" | "Voice"; minutes: number;
  price: string; respondIn: string; when: string; conflict?: string; message: string; since: string; possessive: string; teaser: string;
};
export type Upcoming = { id: string; name: string; day: string; date: number; time: string; kind: "Video" | "Voice"; minutes: number; price: string };

export const REQUESTS: Request[] = [
  { id: "priya", name: "Priya Sharma", handle: "@priya.wellness", note: "First-time booking", kind: "Video", minutes: 30, price: "₹1,500", respondIn: "22h", when: "Thu, Oct 8 · 4:00 – 4:30 PM", conflict: "1 other request for this time · the first one you accept gets the slot", message: "Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.", since: "Aug 2026", possessive: "her", teaser: "Excited to chat about my wellness routine — first time booking!" },
  { id: "rohan", name: "Rohan Mehta", handle: "@rohan.lifts", note: "Booked 2 calls before", kind: "Voice", minutes: 15, price: "₹800", respondIn: "40h", when: "Fri, Oct 9 · 11:00 – 11:15 AM", message: "Quick fitness Q&A, following up on your last reel.", since: "May 2026", possessive: "their", teaser: "Quick fitness Q&A, following up on your last reel." },
];

export const UPCOMING: Upcoming[] = [
  { id: "kabir", name: "Kabir Singh", day: "TODAY", date: 5, time: "4:00 – 4:30 PM", kind: "Video", minutes: 30, price: "₹1,500" },
  { id: "ananya", name: "Ananya Rao", day: "WED", date: 7, time: "6:00 – 6:15 PM", kind: "Voice", minutes: 15, price: "₹800" },
  { id: "meera", name: "Meera Iyer", day: "SAT", date: 10, time: "12:00 – 12:30 PM", kind: "Video", minutes: 30, price: "₹1,500" },
];

export function respond(id: string, body: unknown) {
  const decision = typeof body === "object" && body !== null ? (body as Record<string, unknown>).decision : undefined;
  if (!REQUESTS.some((r) => r.id === id)) return { status: 404, body: { error: "Request not found." } };
  if (decision !== "accept" && decision !== "decline") return { status: 400, body: { error: "Choose accept or decline." } };
  return { status: 200, body: { id, decision } };
}
