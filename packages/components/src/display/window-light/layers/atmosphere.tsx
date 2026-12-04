"use client";

import type * as React from "react";
import { useEffect, useRef } from "react";
import { reducedMotion, useAmbient } from "./ambient";

const grain = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='1' seed='4' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>"
)}")`;

const beamBands = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, currentColor 0 1.1rem, transparent 1.1rem 1.9rem)",
  maskImage: "linear-gradient(to right, transparent, #000 20%, #000 80%, transparent)",
};

const cloud: Keyframe[] = [
  { opacity: 1, offset: 0 },
  { opacity: 1, offset: 0.62 },
  { opacity: 0.4, offset: 0.76 },
  { opacity: 1, offset: 0.92 },
];
const cloudTiming: KeyframeAnimationOptions = {
  duration: 41000,
  iterations: Number.POSITIVE_INFINITY,
  easing: "ease-in-out",
};

const jitter: Keyframe[] = Array.from({ length: 11 }, (_, index) => ({
  translate: `${((index * 29) % 9) - 4.5}rem ${((index * 47) % 9) - 4.5}rem`,
  easing: "steps(2, end)",
}));
const jitterTiming: KeyframeAnimationOptions = {
  duration: 1000,
  iterations: Number.POSITIVE_INFINITY,
};

function Weather({ running, children }: { running: boolean; children: React.ReactNode }) {
  const sky = useRef<HTMLDivElement>(null);
  useAmbient(sky, cloud, cloudTiming, running);
  return (
    <div ref={sky} className="absolute inset-0">
      {children}
    </div>
  );
}

function Headlights({ active }: { active: boolean }) {
  const beam = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!active || reducedMotion()) return;
    let timer = 0;
    let animation: Animation | undefined;
    const pass = () => {
      if (!document.hidden) {
        animation = beam.current?.animate(
          [
            { opacity: 0, transform: "translateX(-110%) rotate(-16deg) skewX(-24deg)" },
            { opacity: 0.3, offset: 0.35 },
            { opacity: 0.3, offset: 0.65 },
            { opacity: 0, transform: "translateX(290%) rotate(-8deg) skewX(14deg)" },
          ],
          { duration: 3200, easing: "cubic-bezier(0.77, 0, 0.175, 1)" }
        );
      }
      timer = window.setTimeout(pass, 9000 + Math.random() * 13000);
    };
    timer = window.setTimeout(pass, 2500);
    return () => {
      clearTimeout(timer);
      animation?.cancel();
    };
  }, [active]);
  return (
    <div
      ref={beam}
      className="absolute top-[-20%] left-0 h-[140%] w-[36%] text-[#ffe6c2] opacity-0 blur-[3px]"
      style={beamBands}
    />
  );
}

function Grain({ night }: { night: boolean }) {
  const film = useRef<HTMLDivElement>(null);
  useAmbient(film, jitter, jitterTiming);
  return (
    <div
      ref={film}
      className="absolute -inset-40 transition-opacity duration-1000 [filter:brightness(120%)_sepia(50%)]"
      style={{ backgroundImage: grain, opacity: night ? 0.16 : 0.12 }}
    />
  );
}

export { Grain, Headlights, Weather };
