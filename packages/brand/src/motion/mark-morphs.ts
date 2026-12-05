import {
  BURST,
  BURST_THIRD,
  BURST_TWO_THIRDS,
  COUNT,
  DISTANCE,
  HALO,
  MARK,
  MAX_DISTANCE,
  mixRay,
  POINT,
  type Ray,
  SLOT,
} from "./geometry/mark-formations";

type MorphState = "intro" | "loading" | "thinking" | "syncing";

const morphStates = new Set<string>(["intro", "loading", "thinking", "syncing"]);
const introSteps = [POINT, BURST, MARK];
const loadingSteps = [MARK, BURST, BURST_THIRD, BURST_TWO_THIRDS, MARK];
const introSettles = introSteps.length * 740 + 200;

function isMorphState(state: string): state is MorphState {
  return morphStates.has(state);
}

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function easeInOutCubic(progress: number) {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
}

function easeOutQuint(progress: number) {
  return 1 - (1 - progress) ** 5;
}

function rayAt(formation: Ray[], index: number): Ray {
  return formation[index] ?? MARK[index] ?? MARK[0]!;
}

function sequence(
  index: number,
  elapsed: number,
  steps: Ray[][],
  timing: { hold: number; move: number; loop: boolean }
) {
  const segment = timing.hold + timing.move;
  const total = steps.length * segment;
  let time = timing.loop
    ? elapsed % total
    : Math.min(elapsed, (steps.length - 1) * segment + timing.hold);
  const step = Math.floor(time / segment);
  time -= step * segment;
  const from = rayAt(steps[step % steps.length] ?? MARK, index);
  if (!timing.loop && step >= steps.length - 1) return from;
  const to = rayAt(steps[(step + 1) % steps.length] ?? MARK, index);
  const lag = ((DISTANCE[index] ?? 0) / MAX_DISTANCE) * timing.move * 0.35;
  return mixRay(from, to, easeInOutCubic(clamp((time - timing.hold - lag) / (timing.move * 0.65))));
}

function morphTarget(state: MorphState, index: number, elapsed: number, reduced: boolean): Ray {
  if (reduced) return rayAt(morphStill(state), index);
  switch (state) {
    case "intro":
      return sequence(index, elapsed, introSteps, { hold: 120, move: 620, loop: false });
    case "loading":
      return sequence(index, elapsed, loadingSteps, { hold: 240, move: 640, loop: true });
    case "thinking": {
      const halo = rayAt(HALO, index);
      const breath = 1 + 0.16 * Math.sin(elapsed / 320);
      const turn = elapsed / 900;
      return { ...halo, pr: halo.pr * breath, pa: halo.pa + turn, a: halo.a + turn };
    }
    case "syncing": {
      const ring = rayAt(BURST, index);
      const head = (elapsed / 45) % COUNT;
      const tail = 1 - ((head - (SLOT[index] ?? 0) + COUNT) % COUNT) / COUNT;
      const turn = elapsed / 1400;
      return {
        ...ring,
        pa: ring.pa + turn,
        a: ring.a + turn,
        l: ring.l * (0.25 + 0.75 * tail),
        w: ring.w * (0.6 + 0.4 * tail),
      };
    }
  }
}

function morphStill(state: MorphState): Ray[] {
  if (state === "thinking") return HALO;
  if (state === "syncing") return BURST;
  return MARK;
}

function morphArrival(index: number, reduced: boolean) {
  if (reduced) return { delay: 0, duration: 0, ease: easeOutQuint };
  return {
    delay: ((DISTANCE[index] ?? 0) / MAX_DISTANCE) * 120,
    duration: 600,
    ease: easeOutQuint,
  };
}

function morphSettles(state: MorphState, reduced: boolean) {
  if (reduced) return 0;
  return state === "intro" ? introSettles : Number.POSITIVE_INFINITY;
}

export { isMorphState, type MorphState, morphArrival, morphSettles, morphStill, morphTarget };
