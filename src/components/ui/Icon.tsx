import { cn } from "@/lib/cn";

/** Icon exported from Figma into public/icons. */
export function Icon({ name, size = 16, className }: { name: string; size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small static SVG, no optimisation needed
    <img src={`/icons/${name}.svg`} alt="" width={size} height={size} className={cn("shrink-0", className)} />
  );
}
