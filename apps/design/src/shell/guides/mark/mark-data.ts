import type { MarkMotionState } from "@locusgraph/brand";

type MarkStateNote = { state: MarkMotionState; name: string; when: string };

export const markStates: MarkStateNote[] = [
  {
    state: "idle",
    name: "Idle",
    when: "At rest, at full strength. Every few seconds a soft band of light passes across the rays, and each reaches out a little as it is lit.",
  },
  {
    state: "loading",
    name: "Loading",
    when: "Waiting on something: the rays open into an even sunburst, turn a third at a time and fold back into the mark.",
  },
  {
    state: "processing",
    name: "Processing",
    when: "The agent is working: a beam sweeps round the mark like a lighthouse, leaving a fading trail. Use it while an answer streams.",
  },
  {
    state: "thinking",
    name: "Thinking",
    when: "Small and inline: the rays draw in to a halo that turns and breathes.",
  },
  {
    state: "syncing",
    name: "Syncing",
    when: "Pulling from a source: the sunburst turns with a comet tail, the lead ray longest.",
  },
  {
    state: "success",
    name: "Done",
    when: "It worked: the rays draw a bold tick from left to right, then it confirms with a soft pop.",
  },
  {
    state: "error",
    name: "Failed",
    when: "It didn't: the rays draw a cross, one stroke and then the other, then give one short, damped shake.",
  },
];

export const markGrounds = {
  light: { background: "#ffffff", ink: "#09090b", label: "Ink on paper" },
  dark: { background: "#111113", ink: "#ededed", label: "Paper on ink" },
} as const;

export type MarkGround = keyof typeof markGrounds;
