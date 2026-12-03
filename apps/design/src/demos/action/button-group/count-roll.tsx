import { type ReactNode, useEffect, useRef } from "react";

const rollEase = "cubic-bezier(0.23, 1, 0.32, 1)";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function rollFrames(direction: number): Keyframe[] {
  if (prefersReducedMotion()) {
    return [{ opacity: 0.4 }, { opacity: 1 }];
  }
  return [
    { opacity: 0, translate: `0 ${direction * 70}%`, filter: "blur(2px)" },
    { opacity: 1, translate: "0 0", filter: "blur(0)" },
  ];
}

export function CountRoll({ value, children }: { value: number; children: ReactNode }) {
  const roll = useRef<HTMLSpanElement>(null);
  const previous = useRef(value);
  useEffect(() => {
    const direction = Math.sign(value - previous.current);
    previous.current = value;
    if (direction === 0) return;
    roll.current?.animate(rollFrames(direction), { duration: 180, easing: rollEase });
  }, [value]);
  return (
    <span className="inline-block overflow-clip">
      <span ref={roll} className="inline-block tabular-nums">
        {children}
      </span>
    </span>
  );
}
