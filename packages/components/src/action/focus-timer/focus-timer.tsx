"use client";

import {
  Check as CheckIcon,
  Pause as PauseIcon,
  Play as PlayIcon,
  Stop as StopIcon,
  Timer as TimerIcon,
} from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { useEffect, useState } from "react";
import { cn } from "../../cn";
import { faceClasses, MorphCell, MorphTray } from "../../motion/morph-tray";
import { useMeasuredWidth } from "../../motion/use-measured-width";
import { Button } from "../button";
import {
  ClockDigits,
  type FocusPhase,
  formatClock,
  formatSpent,
  ProgressRing,
  useFocusClock,
} from "./focus-clock";

type FocusTimerProps = React.ComponentProps<"div"> & {
  duration?: number;
  label?: string;
  onEnd?: (secondsSpent: number) => void;
};

function FocusTimer({
  duration = 1500,
  label = "Start focus",
  onEnd,
  className,
  ...props
}: FocusTimerProps) {
  const [phase, setPhase] = useState<FocusPhase>("idle");
  const [summary, setSummary] = useState(0);
  const [startRef, startWidth] = useMeasuredWidth<HTMLSpanElement>();
  const [doneRef, doneWidth] = useMeasuredWidth<HTMLSpanElement>();
  const [resumeRef, resumeWidth] = useMeasuredWidth<HTMLSpanElement>();
  const end = (spent: number) => {
    setSummary(spent);
    setPhase("done");
    onEnd?.(spent);
  };
  const spent = useFocusClock(duration, phase, end);
  const active = phase === "running" || phase === "paused";
  const paused = phase === "paused";

  useEffect(() => {
    if (phase !== "done") return;
    const timer = setTimeout(() => setPhase("idle"), 2000);
    return () => clearTimeout(timer);
  }, [phase]);

  return (
    <MorphTray
      data-state={phase}
      aria-label="Focus timer"
      role="group"
      className={className}
      {...props}
    >
      <MorphCell shown={phase === "idle"} width={startWidth}>
        <Button variant="secondary" className="px-0" onClick={() => setPhase("running")}>
          <span ref={startRef} className="inline-flex items-center gap-2 px-4">
            <TimerIcon weight="bold" aria-hidden />
            {label}
            <span className="font-normal text-muted-foreground tabular-nums">
              {formatClock(duration)}
            </span>
          </span>
        </Button>
      </MorphCell>
      <MorphCell shown={phase === "done"} width={doneWidth}>
        <span className="inline-flex h-control items-center rounded-pill bg-secondary font-heading text-sm font-medium text-secondary-foreground">
          <span ref={doneRef} role="status" className="inline-flex items-center gap-2 px-4">
            <CheckIcon weight="bold" aria-hidden className="size-4" />
            Focused {formatSpent(summary)}
          </span>
        </span>
      </MorphCell>
      <MorphCell shown={active} width="var(--spacing-control)">
        <span
          className={cn(
            "flex size-control items-center justify-center rounded-pill bg-secondary text-foreground transition-opacity duration-200",
            paused && "opacity-60"
          )}
        >
          <ProgressRing progress={spent / duration} />
        </span>
      </MorphCell>
      <MorphCell shown={active} spaced width="5.25rem">
        <span
          role="timer"
          aria-label={`${formatClock(duration - spent)} left`}
          className={cn(
            "flex h-control w-[5.25rem] items-center justify-center rounded-pill bg-secondary text-sm font-medium transition-colors duration-200",
            paused ? "text-muted-foreground" : "text-foreground"
          )}
        >
          <ClockDigits text={formatClock(duration - spent)} />
        </span>
      </MorphCell>
      <MorphCell shown={active} spaced late width={paused ? resumeWidth : "var(--spacing-control)"}>
        <Button
          variant={paused ? "default" : "secondary"}
          aria-label={paused ? "Resume" : "Pause"}
          onClick={() => setPhase(paused ? "running" : "paused")}
          className="grid h-control w-full px-0"
        >
          <span className={cn("flex items-center justify-center", faceClasses(!paused))}>
            <PauseIcon weight="fill" aria-hidden />
          </span>
          <span
            ref={resumeRef}
            className={cn("inline-flex items-center gap-2 px-4", faceClasses(paused))}
          >
            <PlayIcon weight="fill" aria-hidden />
            Resume
          </span>
        </Button>
      </MorphCell>
      <MorphCell shown={paused} spaced late width="var(--spacing-control)">
        <Button variant="secondary" size="icon" aria-label="End session" onClick={() => end(spent)}>
          <StopIcon weight="fill" aria-hidden />
        </Button>
      </MorphCell>
    </MorphTray>
  );
}

export { FocusTimer, type FocusTimerProps };
