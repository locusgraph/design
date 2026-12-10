import { cn } from "@locusgraph/components";

const dotTones = {
  good: "bg-good",
  warn: "bg-warn",
  destructive: "bg-destructive",
  idle: "shadow-[inset_0_0_0_1.5px_var(--locus-faint)]",
} as const;

export type DotTone = keyof typeof dotTones;

export function StatusDot({ tone, className }: { tone: DotTone; className?: string }) {
  return (
    <span
      aria-hidden
      data-slot="status-dot"
      className={cn("size-1.5 shrink-0 rounded-pill", dotTones[tone], className)}
    />
  );
}
