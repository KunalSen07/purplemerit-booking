import { cn } from "@/lib/cn";

export function Avatar({ name, size, className, tone = "bg-panel", src }: { name: string; size: number; className?: string; tone?: string; src?: string }) {
  return (
    <span aria-hidden style={{ width: size, height: size, backgroundImage: src && `url(${src})` }} className={cn("flex shrink-0 items-center justify-center rounded-full bg-cover text-[15px] font-semibold", tone, className)}>
      {!src && name[0]}
    </span>
  );
}
