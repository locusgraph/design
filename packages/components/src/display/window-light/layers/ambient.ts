"use client";

import type * as React from "react";
import { useEffect } from "react";

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useAmbient(
  target: React.RefObject<Element | null>,
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions,
  running = true
) {
  useEffect(() => {
    if (!running || reducedMotion()) return;
    const animation = target.current?.animate(keyframes, options);
    return () => animation?.cancel();
  }, [target, keyframes, options, running]);
}

function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

const slowSway: KeyframeAnimationOptions = {
  duration: 6200,
  direction: "alternate",
  iterations: Number.POSITIVE_INFINITY,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
};

export { reducedMotion, seededRandom, slowSway, useAmbient };
