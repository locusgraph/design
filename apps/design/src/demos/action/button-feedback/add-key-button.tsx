import { Button, Spinner } from "@locusgraph/components";
import { Check as CheckIcon, Plus as PlusIcon } from "@phosphor-icons/react/ssr";
import { type PhaseStep, usePhaseTimeline } from "./use-phase-timeline";

type AddPhase = "idle" | "adding" | "added";

const addSteps: readonly PhaseStep<AddPhase>[] = [
  ["adding", 700],
  ["added", 2000],
];

const announcement: Record<AddPhase, string> = {
  idle: "",
  adding: "Adding key",
  added: "Key added",
};

export function AddKeyButton() {
  const [phase, run] = usePhaseTimeline<AddPhase>("idle", addSteps);
  return (
    <Button
      className="action-button add-button"
      data-phase={phase}
      aria-busy={phase === "adding" || undefined}
      onClick={run}
    >
      <span className="action-swap">
        <span data-layer="idle" aria-hidden={phase !== "idle" || undefined}>
          <PlusIcon weight="bold" aria-hidden className="add-plus" />
          <span>New key</span>
        </span>
        <span data-layer="adding" aria-hidden>
          <Spinner aria-hidden />
          <span>Adding…</span>
        </span>
        <span data-layer="added" aria-hidden>
          <CheckIcon weight="bold" aria-hidden />
          <span>Key added</span>
        </span>
      </span>
      <span className="sr-only" role="status">
        {announcement[phase]}
      </span>
    </Button>
  );
}
