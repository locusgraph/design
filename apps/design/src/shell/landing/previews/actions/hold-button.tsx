import { Check as CheckIcon, PaperPlaneTilt as PlaneIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { useEffect, useRef, useState } from "react";

type HoldState = "idle" | "holding" | "sent";

const undoFor = 4000;

function useHold() {
  const [state, setState] = useState<HoldState>("idle");
  const timer = useRef(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const reset = () => {
    if (buttonRef.current?.parentElement?.contains(document.activeElement))
      buttonRef.current.focus();
    setState("idle");
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  const start = () => setState((current) => (current === "idle" ? "holding" : current));
  const release = () => setState((current) => (current === "holding" ? "idle" : current));
  const complete = () => {
    setState("sent");
    clearTimeout(timer.current);
    timer.current = window.setTimeout(reset, undoFor);
  };
  const undo = () => {
    clearTimeout(timer.current);
    reset();
  };
  return { state, start, release, complete, undo, buttonRef };
}

function HoldLabel({ sent }: { sent: boolean }) {
  return (
    <span className="hold-label grid whitespace-nowrap" data-sent={sent || undefined}>
      <span className="flex items-center gap-2" aria-hidden={sent || undefined}>
        <PlaneIcon weight="bold" aria-hidden className="hold-plane size-4" />
        Hold to send $1,240
      </span>
      <span className="flex items-center gap-2" aria-hidden={!sent || undefined}>
        <CheckIcon weight="bold" aria-hidden className="size-4" />
        Sent to Northwind
      </span>
    </span>
  );
}

export function HoldButton() {
  const hold = useHold();
  const sent = hold.state === "sent";
  const keyDown = (event: React.KeyboardEvent) => {
    if ((event.key === " " || event.key === "Enter") && !event.repeat) {
      event.preventDefault();
      hold.start();
    }
  };
  const keyUp = (event: React.KeyboardEvent) => {
    if (event.key === " " || event.key === "Enter") hold.release();
  };
  return (
    <div className="flex items-center">
      <div className="relative flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-0">
        <button
          ref={hold.buttonRef}
          type="button"
          data-state={hold.state}
          aria-disabled={sent}
          onPointerDown={hold.start}
          onPointerUp={hold.release}
          onPointerLeave={hold.release}
          onPointerCancel={hold.release}
          onKeyDown={keyDown}
          onKeyUp={keyUp}
          onContextMenu={(event) => event.preventDefault()}
          className="hold-button relative isolate h-11 overflow-hidden rounded-pill bg-primary px-5 text-sm font-medium text-primary-foreground select-none locus-focus-ring"
        >
          <HoldLabel sent={sent} />
          <span
            aria-hidden
            className="hold-fill absolute inset-0 flex items-center px-5 text-white"
            onTransitionEnd={(event) => {
              if (event.propertyName === "clip-path" && hold.state === "holding") hold.complete();
            }}
          >
            <HoldLabel sent={sent} />
          </span>
        </button>
        <button
          type="button"
          onClick={hold.undo}
          inert={!sent}
          data-shown={sent || undefined}
          className="hold-undo flex max-sm:not-data-shown:hidden sm:absolute sm:right-full sm:mr-2 h-9 items-center gap-2 rounded-pill px-3 text-xs text-muted-foreground locus-focus-ring"
        >
          <svg viewBox="0 0 20 20" aria-hidden className="size-4 -rotate-90">
            <circle
              cx="10"
              cy="10"
              r="7"
              className="fill-none stroke-current opacity-20"
              strokeWidth="2"
            />
            <circle
              cx="10"
              cy="10"
              r="7"
              className="hold-undo-ring fill-none stroke-current"
              strokeWidth="2"
              pathLength="1"
            />
          </svg>
          Undo
        </button>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {sent ? "Invoice sent. Undo is available for four seconds." : ""}
      </span>
    </div>
  );
}
