import { Button } from "@locusgraph/components";
import { Check as CheckIcon } from "@phosphor-icons/react/ssr";
import { TrashGlyph } from "./trash-glyph";
import { type PhaseStep, usePhaseTimeline } from "./use-phase-timeline";

type RemovePhase = "idle" | "removing" | "removed";

const removeSteps: readonly PhaseStep<RemovePhase>[] = [
  ["removing", 950],
  ["removed", 2200],
];

export function RemoveMemberButton() {
  const [phase, run] = usePhaseTimeline<RemovePhase>("idle", removeSteps);
  return (
    <Button
      variant="outline"
      className="action-button remove-button text-destructive hover:text-destructive"
      data-phase={phase}
      aria-busy={phase === "removing" || undefined}
      onClick={run}
    >
      <span className="action-swap">
        <span data-layer="idle" aria-hidden={phase === "removed" || undefined}>
          <TrashGlyph />
          <span>Remove member</span>
        </span>
        <span data-layer="removed" aria-hidden>
          <CheckIcon weight="bold" aria-hidden />
          <span>Removed</span>
        </span>
      </span>
      <span className="sr-only" role="status">
        {phase === "removed" ? "Member removed" : ""}
      </span>
    </Button>
  );
}
