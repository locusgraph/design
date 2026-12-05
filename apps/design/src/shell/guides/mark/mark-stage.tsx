import { LocusGraphMotion, type MarkMotionState } from "@locusgraph/brand";
import { ToggleGroup, ToggleGroupItem } from "@locusgraph/components";
import { useEffect, useState } from "react";
import { markStates } from "./mark-data";

export function MarkStage() {
  const [state, setState] = useState<MarkMotionState>("intro");
  const [replay, setReplay] = useState(0);
  const settle = (settled: MarkMotionState) => {
    if (settled !== "intro") return;
    globalThis.setTimeout(
      () => setState((current) => (current === "intro" ? "loading" : current)),
      900
    );
  };
  const playIntro = () => {
    setReplay((count) => count + 1);
    setState("intro");
  };

  return (
    <div className="flex flex-col items-center gap-6 border-y border-border py-10">
      <button
        type="button"
        onClick={playIntro}
        title="Play the intro again"
        className="locus-focus-ring transition-[scale] duration-150 ease-locus-out active:scale-[0.97] motion-reduce:active:scale-100"
      >
        <LocusGraphMotion
          key={state === "intro" ? `intro-${replay}` : "stage"}
          state={state}
          size={220}
          label={`LocusGraph mark, ${state}`}
          onSettle={settle}
        />
      </button>
      <ToggleGroup
        type="single"
        variant="outline"
        size="sm"
        value={state === "intro" ? "" : state}
        onValueChange={(value) => value && setState(value as MarkMotionState)}
        aria-label="Show a state"
        className="flex-wrap justify-center"
      >
        {markStates.map((note) => (
          <ToggleGroupItem key={note.state} value={note.state}>
            {note.name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

function ReplayingMark({ state }: { state: MarkMotionState }) {
  const ending = state === "success" || state === "error";
  const [working, setWorking] = useState(ending);
  useEffect(() => {
    if (!ending) return;
    const timer = globalThis.setInterval(() => setWorking((current) => !current), 1800);
    return () => globalThis.clearInterval(timer);
  }, [ending]);
  return <LocusGraphMotion state={ending && working ? "processing" : state} size={88} />;
}

export function MarkStateList() {
  return (
    <ul className="grid border-t border-border sm:grid-cols-2">
      {markStates.map((note) => (
        <li
          key={note.state}
          className="flex gap-5 border-b border-border py-5 sm:odd:border-r sm:odd:pr-5 sm:even:pl-5"
        >
          <span className="grid size-22 shrink-0 place-items-center">
            <ReplayingMark state={note.state} />
          </span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className="text-sm font-semibold">{note.name}</span>
            <span className="text-sm text-pretty text-muted-foreground">{note.when}</span>
            <code className="pt-1 font-mono text-2xs text-faint">{`state="${note.state}"`}</code>
          </span>
        </li>
      ))}
    </ul>
  );
}
