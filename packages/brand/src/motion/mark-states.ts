import { CROSS, CROSS_RANK, TICK, TICK_RANK } from "./geometry/mark-endings";
import {
  MARK,
  POINT,
  type Ray,
  REACH,
  reachFromInnerEnd,
  shiftRay,
  TAU,
} from "./geometry/mark-formations";
import { beam, idleSweep } from "./mark-light";
import { isMorphState, morphArrival, morphSettles, morphStill, morphTarget } from "./mark-morphs";

type MarkMotionState =
  | "idle"
  | "intro"
  | "loading"
  | "processing"
  | "thinking"
  | "syncing"
  | "success"
  | "error";

type Arrival = { delay: number; duration: number; ease: (progress: number) => number };

const dim = 0.26;
const endingArrives = { success: 360 + 380, error: 400 + 340 };

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function easeInOut(progress: number) {
  return progress < 0.5 ? 8 * progress ** 4 : 1 - (-2 * progress + 2) ** 4 / 2;
}

function rayAt(formation: Ray[], index: number): Ray {
  return formation[index] ?? MARK[index] ?? MARK[0]!;
}

function scaleAboutCentre(ray: Ray, scale: number): Ray {
  return {
    ...ray,
    pr: ray.pr * scale,
    l: ray.l * scale,
    r1: ray.r1 * scale,
    r2: ray.r2 * scale,
    w: ray.w * scale,
  };
}

function processing(index: number, elapsed: number, reduced: boolean): Ray {
  const base = rayAt(MARK, index);
  if (reduced) return { ...base, o: 0.5 + 0.22 * Math.sin(elapsed / 700) };
  const light = beam(index, elapsed);
  return { ...reachFromInnerEnd(base, 1 + 0.07 * light), o: dim + (1 - dim) * light };
}

function ending(state: "success" | "error", index: number, elapsed: number, reduced: boolean) {
  if (state === "success") {
    const since = elapsed - endingArrives.success;
    const pop =
      !reduced && since > 0 && since < 320 ? 1 + 0.08 * Math.sin((since / 320) * Math.PI) : 1;
    return scaleAboutCentre(rayAt(TICK, index), pop);
  }
  const since = clamp((elapsed - endingArrives.error) / 560);
  const shake =
    !reduced && since > 0 && since < 1 ? 0.9 * Math.sin(since * 3 * TAU) * (1 - since) ** 2 : 0;
  return shiftRay(rayAt(CROSS, index), shake, 0);
}

function markTarget(state: MarkMotionState, index: number, elapsed: number, reduced = false): Ray {
  if (isMorphState(state)) return morphTarget(state, index, elapsed, reduced);
  const base = rayAt(MARK, index);
  switch (state) {
    case "idle": {
      const light = reduced ? 0 : idleSweep(index, elapsed);
      return { ...reachFromInnerEnd(base, 1 + 0.08 * light), w: base.w * (1 + 0.14 * light) };
    }
    case "processing":
      return processing(index, elapsed, reduced);
    case "success":
    case "error":
      return ending(state, index, elapsed, reduced);
    default:
      return base;
  }
}

function markArrival(state: MarkMotionState, index: number, reduced = false): Arrival {
  if (isMorphState(state)) return morphArrival(index, reduced);
  if (reduced) return { delay: 0, duration: 0, ease: easeInOut };
  if (state === "success") {
    return { delay: (TICK_RANK[index] ?? 0) * 360, duration: 380, ease: easeInOut };
  }
  if (state === "error") {
    return { delay: (CROSS_RANK[index] ?? 0) * 400, duration: 340, ease: easeInOut };
  }
  return { delay: (REACH[index] ?? 0) * 60, duration: 320, ease: easeInOut };
}

function markStill(state: MarkMotionState): Ray[] {
  if (isMorphState(state)) return morphStill(state);
  if (state === "success") return TICK;
  if (state === "error") return CROSS;
  if (state === "processing") return MARK.map((ray) => ({ ...ray, o: 0.6 }));
  return MARK;
}

function introStart(): Ray[] {
  return POINT.map((ray) => ({ ...ray }));
}

function settlesAfter(state: MarkMotionState, reduced = false) {
  if (isMorphState(state)) return morphSettles(state, reduced);
  if (state === "success") return reduced ? 0 : endingArrives.success + 420;
  if (state === "error") return reduced ? 0 : endingArrives.error + 620;
  if (reduced && state === "idle") return 0;
  return Number.POSITIVE_INFINITY;
}

export {
  clamp,
  introStart,
  type MarkMotionState,
  markArrival,
  markStill,
  markTarget,
  settlesAfter,
};
