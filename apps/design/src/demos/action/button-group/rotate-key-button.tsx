import { Button } from "@locusgraph/components";
import { ArrowsClockwise as RefreshCwIcon } from "@phosphor-icons/react/ssr";
import { useEffect } from "react";
import { DoneCheck, DoneSwap } from "../../../shell/feedback/done-swap";
import { type PhaseStep, usePhaseTimeline } from "../button-feedback/use-phase-timeline";

type RotatePhase = "idle" | "rotating" | "rotated";

const rotateSteps: readonly PhaseStep<RotatePhase>[] = [
  ["rotating", 700],
  ["rotated", 2000],
];

const announcement: Record<RotatePhase, string> = {
  idle: "",
  rotating: "Rotating key",
  rotated: "Key rotated",
};

export function RotateKeyButton({ onRotated }: { onRotated: () => void }) {
  const [phase, run] = usePhaseTimeline<RotatePhase>("idle", rotateSteps);
  useEffect(() => {
    if (phase === "rotated") onRotated();
  }, [phase, onRotated]);
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Rotate key"
      aria-busy={phase === "rotating" || undefined}
      className="done-host rotate-key"
      data-phase={phase}
      onClick={run}
    >
      <DoneSwap
        done={phase === "rotated"}
        idle={<RefreshCwIcon weight="bold" aria-hidden data-icon-motion="turn" />}
        doneContent={<DoneCheck />}
      />
      <span className="sr-only" role="status">
        {announcement[phase]}
      </span>
    </Button>
  );
}
