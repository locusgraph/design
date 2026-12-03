import { type ReactNode, useEffect, useRef } from "react";

const rollEase = "cubic-bezier(0.23, 1, 0.32, 1)";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function CountRoll({ value, children }: { value: number; children: ReactNode }) {
  const roll = useRef<HTMLSpanElement>(null);
  const previous = useRef(value);
  useEffect(() => {
    const direction = Math.sign(value - previous.current);
    previous.current = value;
    if (direction === 0 || prefersReducedMotion()) return;
    roll.current?.animate(
      [
        { opacity: 0, translate: `0 ${direction * 4}px` },
        { opacity: 1, translate: "0 0" },
      ],
      { duration: 150, easing: rollEase }
    );
  }, [value]);
  return (
    <span ref={roll} className="inline-block tabular-nums">
      {children}
    </span>
  );
}
