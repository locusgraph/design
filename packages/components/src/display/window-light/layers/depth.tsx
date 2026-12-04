import { cn } from "../../../cn";
import type { DayLook } from "../daylight";

const bands = [
  { blur: 0.5, mask: "transparent 0, #000 12.5%, #000 25%, transparent 37.5%" },
  { blur: 8, mask: "transparent 12.5%, #000 25%, #000 37.5%, transparent 50%" },
  { blur: 25, mask: "transparent 25%, #000 37.5%, #000 50%, transparent 62.5%" },
  { blur: 50, mask: "transparent 37.5%, #000 50%, #000 62.5%, transparent 75%" },
  { blur: 100, mask: "transparent 50%, #000 62.5%, #000 75%, transparent 87.5%" },
  { blur: 100, mask: "transparent 62.5%, #000 75%, #000 87.5%, transparent" },
  { blur: 100, mask: "transparent 75%, #000 87.5%, #000" },
  { blur: 100, mask: "transparent 87.5%, #000" },
];

function FocusFalloff() {
  return (
    <div className="absolute top-[calc(50cqh-50cqw)] left-[calc(50cqw-100cqh)] h-[100cqw] w-[100cqh] rotate-90">
      {bands.map((band) => {
        const mask = `linear-gradient(180deg, ${band.mask})`;
        return (
          <div
            key={band.mask}
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${band.blur}px)`,
              WebkitBackdropFilter: `blur(${band.blur}px)`,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        );
      })}
    </div>
  );
}

function WallFade({ look, narrow, moving }: { look: DayLook; narrow: boolean; moving: boolean }) {
  const fade = `linear-gradient(${narrow ? 75 : 85}deg, #000, #000 ${narrow ? 45 : 20}%, transparent)`;
  return (
    <div
      className={cn(
        "absolute inset-0 bg-current",
        !moving && "transition-colors duration-[3s] ease-locus-in-out"
      )}
      style={{ color: look.lit, maskImage: fade, WebkitMaskImage: fade }}
    />
  );
}

export { FocusFalloff, WallFade };
