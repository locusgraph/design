"use client";

import { useEffect, useRef, useState } from "react";
import { RollingText } from "../../motion/rolling-text";

type FocusPhase = "idle" | "running" | "paused" | "done";

function formatClock(seconds: number) {
  const whole = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(whole / 60);
  return `${String(minutes).padStart(2, "0")}:${String(whole % 60).padStart(2, "0")}`;
}

function formatSpent(seconds: number) {
  const whole = Math.max(1, Math.round(seconds));
  if (whole < 60) return `${whole}s`;
  const minutes = Math.floor(whole / 60);
  return whole % 60 === 0 ? `${minutes}m` : `${minutes}m ${whole % 60}s`;
}

function useFocusClock(duration: number, phase: FocusPhase, onFinish: (spent: number) => void) {
  const [spent, setSpent] = useState(0);
  const banked = useRef(0);
  const startedAt = useRef(0);
  const finish = useRef(onFinish);

  useEffect(() => {
    finish.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    if (phase === "idle") {
      banked.current = 0;
      setSpent(0);
    }
    if (phase !== "running") return;
    startedAt.current = performance.now();
    const tick = () => {
      const total = banked.current + (performance.now() - startedAt.current) / 1000;
      setSpent(Math.min(total, duration));
      if (total >= duration) finish.current(duration);
    };
    const timer = setInterval(tick, 250);
    return () => {
      clearInterval(timer);
      banked.current += (performance.now() - startedAt.current) / 1000;
    };
  }, [phase, duration]);

  return spent;
}

function ClockDigits({ text }: { text: string }) {
  const [minutes, seconds] = text.split(":");
  return (
    <span className="inline-flex tabular-nums">
      <RollingText text={minutes ?? ""} direction={-1} />:{seconds}
    </span>
  );
}

function ProgressRing({ progress }: { progress: number }) {
  const circumference = 2 * Math.PI * 7;
  return (
    <svg aria-hidden viewBox="0 0 18 18" className="size-[1.125rem] -rotate-90">
      <circle cx="9" cy="9" r="7" fill="none" strokeWidth="2" className="stroke-foreground/10" />
      <circle
        cx="9"
        cy="9"
        r="7"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
        className="stroke-current transition-[stroke-dashoffset] duration-[250ms] ease-linear"
      />
    </svg>
  );
}

export { ClockDigits, type FocusPhase, formatClock, formatSpent, ProgressRing, useFocusClock };
