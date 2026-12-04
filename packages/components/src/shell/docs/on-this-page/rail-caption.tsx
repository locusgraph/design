"use client";

import { useEffect, useRef } from "react";
import { cn } from "../../../cn";

type RailCaptionProps = {
  sections: { id: string; title: string }[];
  shownIndex: number;
  isPreview: boolean;
  minutesLeft: number;
  totalMinutes: number;
  readFraction: number;
  showReadingTime: boolean;
};

const rollClassName =
  "absolute inset-0 transition-[opacity,translate,color] duration-200 ease-[ease-locus-out] motion-reduce:translate-y-0";

function rollPosition(index: number, shownIndex: number) {
  return cn(
    index === shownIndex ? "opacity-100" : "opacity-0",
    index < shownIndex && "-translate-y-[4px]",
    index > shownIndex && "translate-y-[4px]"
  );
}

function minuteSteps(totalMinutes: number) {
  return Array.from({ length: Math.min(totalMinutes, 99) }, (_, step) => totalMinutes - step);
}

const TICK_EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useTickOnChange(value: number) {
  const target = useRef<SVGSVGElement>(null);
  const previous = useRef(value);
  useEffect(() => {
    if (previous.current === value) {
      return;
    }
    previous.current = value;
    if (prefersReducedMotion()) {
      return;
    }
    target.current?.animate(
      [
        { scale: "0.8", rotate: "-12deg" },
        { scale: "1", rotate: "0deg" },
      ],
      { duration: 240, easing: TICK_EASE }
    );
  }, [value]);
  return target;
}

function ReadingClock({
  readFraction,
  minutesLeft,
}: {
  readFraction: number;
  minutesLeft: number;
}) {
  const clock = useTickOnChange(minutesLeft);
  return (
    <svg
      ref={clock}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      className="size-3 shrink-0 overflow-visible"
    >
      <circle cx={8} cy={8} r={6.4} />
      <line x1={8} y1={8} x2={5.8} y2={8} className="opacity-60" />
      <line
        x1={8}
        y1={8}
        x2={10.6}
        y2={8}
        className="origin-[8px_8px] transition-[rotate] duration-120 ease-linear motion-reduce:transition-none"
        style={{ rotate: `${readFraction * 360 - 90}deg` }}
      />
    </svg>
  );
}

function RailCaption({
  sections,
  shownIndex,
  isPreview,
  minutesLeft,
  totalMinutes,
  readFraction,
  showReadingTime,
}: RailCaptionProps) {
  const steps = minuteSteps(totalMinutes);
  const minuteIndex = steps.indexOf(minutesLeft);

  return (
    <div aria-hidden className="flex min-w-0 flex-1 flex-col">
      <div className="relative h-[52px] overflow-hidden">
        {sections.map((section, index) => (
          <p
            key={section.id}
            data-preview={isPreview && index === shownIndex ? "" : undefined}
            className={cn(
              rollClassName,
              "text-xs leading-snug text-foreground data-preview:text-muted-foreground",
              rollPosition(index, shownIndex)
            )}
          >
            {section.title}
          </p>
        ))}
      </div>
      {showReadingTime && (
        <div className="flex h-4 items-center gap-[5px] text-2xs text-muted-foreground tabular-nums in-data-[placement=right]:flex-row-reverse">
          <ReadingClock readFraction={readFraction} minutesLeft={minutesLeft} />
          <div className="relative h-4 min-w-0 flex-1 overflow-hidden">
            {steps.map((minutes, index) => (
              <span key={minutes} className={cn(rollClassName, rollPosition(index, minuteIndex))}>
                {minutes} min left
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export { RailCaption };
