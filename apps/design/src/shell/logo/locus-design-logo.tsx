import { cn } from "@locusgraph/components";
import { useId } from "react";
import { dotBrush, underlineBrush } from "./brush-paths";
import { BrushedRays } from "./brushed-mark";
import { type BrushPalette, Paintbrush } from "./paintbrush";

const themedBrush: BrushPalette = {
  ink: "currentColor",
  ground: "var(--locus-background)",
  paint: "var(--brand-brush)",
  hair: "var(--brand-brush-hair)",
};

function BrushedMark() {
  const id = useId().replaceAll(":", "");
  return (
    <svg
      aria-hidden
      viewBox="-16 -16 32 32"
      className="size-[1.8em] shrink-0 overflow-visible"
      data-slot="locus-design-mark"
    >
      <BrushedRays />
      <Paintbrush id={`brush-${id}`} palette={themedBrush} />
    </svg>
  );
}

function BrushedDesign() {
  return (
    <span className="locus-design-serif relative ml-[0.04em]">
      des
      <span className="relative">
        ı
        <svg
          aria-hidden
          viewBox="0 0 12 12"
          className="locus-design-brush absolute top-[0.06em] left-1/2 size-[0.34em] -translate-x-1/2"
        >
          <path d={dotBrush} />
        </svg>
      </span>
      gn
      <svg
        aria-hidden
        viewBox="0 0 100 12"
        preserveAspectRatio="none"
        className="locus-design-brush absolute -right-[0.12em] -bottom-[0.3em] left-[0.04em] h-[0.3em]"
      >
        <path d={underlineBrush} />
      </svg>
    </span>
  );
}

export function LocusDesignLogo({ className }: { className?: string }) {
  return (
    <span
      data-slot="locus-design-logo"
      className={cn("inline-flex items-center gap-[0.5em] font-brand tracking-tight", className)}
    >
      <span className="sr-only">locus design</span>
      <BrushedMark />
      <span aria-hidden className="leading-none">
        <span className="font-bold">locus</span>
        <BrushedDesign />
      </span>
    </span>
  );
}
