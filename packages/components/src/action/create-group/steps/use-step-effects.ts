"use client";

import { type RefObject, useEffect, useRef } from "react";
import type { GroupStep } from "../create-group-parts";

type StepTargets = {
  section: RefObject<HTMLDivElement | null>;
  input: RefObject<HTMLInputElement | null>;
  trigger: RefObject<HTMLButtonElement | null>;
};

const createdHoldMs = 1400;

function useStepEffects(step: GroupStep, close: () => void, targets: StepTargets) {
  const shownStep = useRef(step);

  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    const focusTarget = {
      people: targets.section.current?.querySelector("button"),
      name: targets.input.current,
      closed: targets.trigger.current,
    }[step as "people" | "name" | "closed"];
    focusTarget?.focus({ preventScroll: true });
  }, [step, targets]);

  useEffect(() => {
    if (step !== "created") return;
    const timer = setTimeout(close, createdHoldMs);
    return () => clearTimeout(timer);
  }, [step, close]);
}

export { useStepEffects };
