"use client";

import type * as React from "react";
import { cn } from "../../../cn";
import type { DayLook } from "../daylight";

type Size = { width: number; height: number };

const barShare = `${(100 / 180) * 100}%`;
const slatShape = `polygon(0 0, ${barShare} 10px, ${barShare} calc(100% - 10px), 0 100%)`;

function slatMetrics(size: Size, open: number) {
  const narrow = size.width < 600;
  const closed = narrow ? 42 : 56;
  const pitch = closed + (narrow ? 16 : 8);
  return {
    count: Math.ceil(size.height / 36) + 4,
    pitch: pitch * (1 + open * 0.15),
    thickness: closed - (closed - 20) * open,
  };
}

function Blinds({ look, size, moving }: { look: DayLook; size: Size; moving: boolean }) {
  const { count, pitch, thickness } = slatMetrics(size, look.open);
  const swing = -20 + look.open * 4;
  const reach = look.open * 10 + (0.5 - look.sweep) * 6;
  const slatMotion = moving
    ? undefined
    : "[transition:top_0.5s_var(--ease-locus-in-out),left_0.5s_var(--ease-locus-in-out),height_0.5s_var(--ease-locus-in-out),color_3s_ease-in-out] motion-reduce:transition-none";
  return (
    <>
      <div
        className={cn(
          "absolute top-0 left-0 h-0 w-[100cqw] [perspective:50cqw]",
          !moving &&
            "transition-transform duration-[1.2s] ease-locus-out motion-reduce:transition-none"
        )}
        style={{ transform: `rotate(${swing}deg) translateX(${reach}cqw)` }}
      >
        <div className="[transform-style:preserve-3d]">
          {Array.from({ length: count }, (_, index) => {
            const slat: React.CSSProperties = {
              top: `${index * pitch - 300}px`,
              left: `${-index}cqw`,
              height: `${thickness + 20}px`,
              color: look.shade,
            };
            return (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: slats are positional and never reorder
                key={index}
                className={cn(
                  "absolute w-[180cqw] [transform:translateX(12cqw)_rotateY(4deg)] blur-[6px]",
                  slatMotion
                )}
                style={slat}
              >
                <div className="absolute inset-0 bg-current" style={{ clipPath: slatShape }} />
              </div>
            );
          })}
        </div>
      </div>
      <div
        className={cn(
          "absolute top-0 right-[30cqw] h-full w-6 blur-[6px]",
          !moving && "transition-colors duration-[3s] ease-locus-in-out"
        )}
        style={{ backgroundColor: look.shade }}
      />
    </>
  );
}

export { Blinds, type Size };
