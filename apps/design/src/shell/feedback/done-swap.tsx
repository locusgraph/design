import { Check as CheckIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";

type DoneSwapProps = { done: boolean; idle: ReactNode; doneContent: ReactNode };

export function DoneSwap({ done, idle, doneContent }: DoneSwapProps) {
  return (
    <span className="done-swap" data-done={done || undefined}>
      <span className="done-swap-idle" aria-hidden={done || undefined}>
        {idle}
      </span>
      <span className="done-swap-done" aria-hidden={!done || undefined}>
        {doneContent}
      </span>
    </span>
  );
}

export function DoneCheck() {
  return <CheckIcon weight="bold" aria-hidden className="done-check" />;
}
