import { LocusGraphMotion, type MarkMotionState } from "@locusgraph/brand";
import { useEffect, useState } from "react";
import { ExhibitToggle } from "./exhibit-toggle";

type MarkChoice = "idle" | "processing" | "success" | "error";

const markOptions: { value: MarkChoice; label: string }[] = [
  { value: "idle", label: "Idle" },
  { value: "processing", label: "Working" },
  { value: "success", label: "Done" },
  { value: "error", label: "Failed" },
];

const cycle: { state: MarkChoice; hold: number }[] = [
  { state: "idle", hold: 2600 },
  { state: "processing", hold: 3200 },
  { state: "success", hold: 2200 },
  { state: "processing", hold: 2600 },
  { state: "error", hold: 2200 },
];

function useMarkCycle(running: boolean) {
  const [step, setStep] = useState(0);
  const current = cycle[step] ?? cycle[0]!;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep((index) => (index + 1) % cycle.length), current.hold);
    return () => clearTimeout(timer);
  }, [current.hold, running]);
  return current.state;
}

export function MarkPreview() {
  const [picked, setPicked] = useState<MarkChoice>();
  const cycled = useMarkCycle(picked === undefined);
  const state: MarkMotionState = picked ?? cycled;
  return (
    <div className="flex flex-col items-center gap-6">
      <LocusGraphMotion state={state} size={104} label="The LocusGraph mark" />
      <ExhibitToggle
        label="Mark state"
        options={markOptions}
        value={picked ?? cycled}
        onChange={setPicked}
      />
    </div>
  );
}
