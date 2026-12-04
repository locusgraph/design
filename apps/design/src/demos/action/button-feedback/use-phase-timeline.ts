import { useCallback, useEffect, useRef, useState } from "react";

export type PhaseStep<Phase extends string> = readonly [phase: Phase, holdMs: number];

export function usePhaseTimeline<Phase extends string>(
  resting: Phase,
  steps: readonly PhaseStep<Phase>[]
) {
  const [phase, setPhase] = useState<Phase>(resting);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const run = useCallback(() => {
    if (timers.current.length > 0) return;
    let startsAt = 0;
    for (const [next, holdMs] of steps) {
      timers.current.push(setTimeout(() => setPhase(next), startsAt));
      startsAt += holdMs;
    }
    const settle = () => {
      setPhase(resting);
      timers.current = [];
    };
    timers.current.push(setTimeout(settle, startsAt));
  }, [resting, steps]);
  return [phase, run] as const;
}
