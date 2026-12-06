"use client";

import * as React from "react";
import { MARK, mixRay, type Ray, rayPath } from "./geometry/mark-formations";
import {
  clamp,
  introStart,
  type MarkMotionState,
  markArrival,
  markTarget,
  settlesAfter,
} from "./mark-states";

type LocusGraphMotionProps = Omit<React.SVGProps<SVGSVGElement>, "children"> & {
  state?: MarkMotionState;
  size?: number;
  label?: string;
  onSettle?: (state: MarkMotionState) => void;
};

const markViewBox = "-15.5 -15.5 31 31";
const rayKeys = MARK.map((_, index) => `ray-${index + 1}`);

function paint(paths: SVGPathElement[], rays: Ray[]) {
  rays.forEach((ray, index) => {
    paths[index]?.setAttribute("d", rayPath(ray));
    paths[index]?.setAttribute("fill-opacity", ray.o.toFixed(3));
  });
}

function prefersReducedMotion() {
  return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function useLatest<Value>(value: Value) {
  const ref = React.useRef(value);
  React.useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref;
}

function nextFrame(state: MarkMotionState, from: Ray[], elapsed: number, reduced: boolean) {
  return MARK.map((_, index) => {
    const target = markTarget(state, index, elapsed, reduced);
    if (state === "intro") return target;
    const { delay, duration, ease } = markArrival(state, index, reduced);
    const origin = from[index] ?? target;
    if (duration === 0) return target;
    return mixRay(origin, target, ease(clamp((elapsed - delay) / duration)));
  });
}

function useMarkAnimation(
  svg: React.RefObject<SVGSVGElement | null>,
  live: React.RefObject<Ray[]>,
  state: MarkMotionState,
  onSettle: React.RefObject<((state: MarkMotionState) => void) | undefined>
) {
  React.useEffect(() => {
    const root = svg.current;
    if (!root) return;
    const paths = Array.from(root.querySelectorAll("path"));
    const reduced = prefersReducedMotion();
    const from = live.current.map((ray) => ({ ...ray }));
    const start = performance.now();
    const settleAt = settlesAfter(state, reduced);
    let frame = 0;
    let visible = true;
    let settled = false;
    const tick = (now: number) => {
      frame = 0;
      const elapsed = Math.max(0, now - start);
      live.current = nextFrame(state, from, elapsed, reduced);
      paint(paths, live.current);
      if (!settled && elapsed >= settleAt) {
        settled = true;
        onSettle.current?.(state);
      }
      if (!settled && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!settled && visible && !document.hidden && !frame) frame = requestAnimationFrame(tick);
    };
    const observer =
      typeof IntersectionObserver === "undefined"
        ? undefined
        : new IntersectionObserver(([entry]) => {
            visible = entry?.isIntersecting ?? true;
            wake();
          });
    observer?.observe(root);
    document.addEventListener("visibilitychange", wake);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", wake);
    };
  }, [svg, live, state, onSettle]);
}

function LocusGraphMotion({
  state = "idle",
  size = 32,
  label,
  onSettle,
  ...props
}: LocusGraphMotionProps) {
  const svg = React.useRef<SVGSVGElement>(null);
  const live = React.useRef<Ray[]>(
    state === "intro" ? introStart() : MARK.map((ray) => ({ ...ray }))
  );
  const settle = useLatest(onSettle);
  useMarkAnimation(svg, live, state, settle);

  return (
    <svg
      ref={svg}
      viewBox={markViewBox}
      width={size}
      height={size}
      fill="currentColor"
      data-slot="locusgraph-motion"
      data-state={state}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...props}
    >
      {rayKeys.map((key, index) => (
        <path
          key={key}
          d={rayPath(live.current[index] ?? MARK[0]!)}
          fillOpacity={live.current[index]?.o ?? 1}
        />
      ))}
    </svg>
  );
}

export type { MarkMotionState };
export { LocusGraphMotion, type LocusGraphMotionProps };
