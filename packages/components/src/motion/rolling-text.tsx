"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const rollEase = "cubic-bezier(0.23, 1, 0.32, 1)";
const settled: Keyframe = { opacity: 1, translate: "0 0", filter: "blur(0)" };

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function offset(direction: number, distance: number, blur: number): Keyframe {
  if (prefersReducedMotion()) {
    return { opacity: 0 };
  }
  return { opacity: 0, translate: `0 ${direction * distance}px`, filter: `blur(${blur}px)` };
}

function LeavingText({
  text,
  direction,
  onDone,
}: {
  text: string;
  direction: number;
  onDone: () => void;
}) {
  const leaving = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const animation = leaving.current?.animate([settled, offset(-direction, 6, 4)], {
      duration: 150,
      easing: rollEase,
      fill: "forwards",
    });
    if (!animation) {
      onDone();
      return;
    }
    animation.onfinish = onDone;
    return () => animation.cancel();
  }, [direction, onDone]);
  return (
    <span ref={leaving} aria-hidden className="col-start-1 row-start-1">
      {text}
    </span>
  );
}

function RollingText({ text, direction }: { text: string; direction: number }) {
  const entering = useRef<HTMLSpanElement>(null);
  const previous = useRef(text);
  const changes = useRef(0);
  const [leaving, setLeaving] = useState<{ text: string; key: number } | null>(null);
  const clearLeaving = useCallback(() => setLeaving(null), []);

  useLayoutEffect(() => {
    if (previous.current === text) return;
    changes.current += 1;
    setLeaving({ text: previous.current, key: changes.current });
    previous.current = text;
    entering.current?.animate([offset(direction, 10, 4), settled], {
      duration: 220,
      easing: rollEase,
    });
  }, [text, direction]);

  return (
    <span data-slot="rolling-text" className="inline-grid justify-items-center tabular-nums">
      {leaving ? (
        <LeavingText
          key={leaving.key}
          text={leaving.text}
          direction={direction}
          onDone={clearLeaving}
        />
      ) : null}
      <span ref={entering} className="col-start-1 row-start-1">
        {text}
      </span>
    </span>
  );
}

export { RollingText };
