"use client";

import { useEffect, useRef, useState } from "react";
import { minutesInDay, minutesOf } from "./daylight";

const lapseDuration = 12000;

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function easeOutQuart(progress: number) {
  return 1 - (1 - progress) ** 4;
}

function useDayTime(time: Date | undefined) {
  const [live, setLive] = useState<number | null>(null);
  const [scrubbed, setScrubbed] = useState<number | null>(null);
  const [lapsing, setLapsing] = useState(false);
  const frame = useRef(0);
  const shown = useRef<number | null>(null);
  const fixed = time ? minutesOf(time) : null;

  useEffect(() => {
    if (fixed !== null) return;
    const tick = () => setLive(minutesOf(new Date()));
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, [fixed]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const base = fixed ?? live;
  const minutes = scrubbed ?? base;

  const show = (value: number | null) => {
    shown.current = value;
    setScrubbed(value);
  };

  const startLapse = () => {
    if (base === null || lapsing) return;
    cancelAnimationFrame(frame.current);
    setLapsing(true);
    let last = performance.now();
    let current = shown.current ?? base;
    const step = (now: number) => {
      current += ((now - last) / lapseDuration) * minutesInDay;
      last = now;
      show(current);
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  const stopLapse = () => {
    if (!lapsing) return;
    cancelAnimationFrame(frame.current);
    setLapsing(false);
    const from = shown.current;
    const target = fixed ?? minutesOf(new Date());
    if (from === null) return;
    const distance = (((target - from) % minutesInDay) + minutesInDay) % minutesInDay;
    if (reducedMotion() || distance < 1) {
      show(null);
      return;
    }
    const duration = Math.min(2400, Math.max(600, (distance / minutesInDay) * 3200));
    const startedAt = performance.now();
    const glide = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      show(from + distance * easeOutQuart(progress));
      if (progress < 1) frame.current = requestAnimationFrame(glide);
      else show(null);
    };
    frame.current = requestAnimationFrame(glide);
  };

  return { minutes, lapsing, gliding: scrubbed !== null && !lapsing, startLapse, stopLapse };
}

export { useDayTime };
