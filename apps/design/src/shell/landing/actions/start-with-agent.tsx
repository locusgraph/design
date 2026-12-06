import { cn } from "@locusgraph/components";
import { Check as CheckIcon, Copy as CopyIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { useEffect, useRef, useState } from "react";
import { claudePath, cursorPath, openaiPath, vscodePath } from "./agent-mark-paths";

export const agentPrompt = `Build this UI with the Locus Design system.

1. Read https://design.locusgraph.com/DESIGN.md first. It lists every component, block and agent part, how to install them and the house style.
2. Before using a component, fetch its page by adding .md to its path, for example https://design.locusgraph.com/loop/approval/approval.md, and use the props it documents. Do not guess props.
3. Install with pnpm add @locusgraph/components (plus @locusgraph/blocks, @locusgraph/loop or @locusgraph/brand when needed) and import the CSS listed in DESIGN.md.
4. Follow the house style: square containers, pill buttons, ruled lines instead of cards, the locus-eyebrow class for small labels, tokens instead of raw colors.`;

const agentChips = [
  { label: "Claude Code", path: claudePath, tone: "text-[#d97757]" },
  { label: "Cursor", path: cursorPath, tone: "text-[#0a0a0a]" },
  { label: "VS Code", path: vscodePath, tone: "text-[#0078d4]" },
  { label: "Codex", path: openaiPath, tone: "text-[#0a0a0a]" },
];

function AgentChips() {
  return (
    <span aria-hidden className="agent-chips flex">
      {agentChips.map((chip) => (
        <span
          key={chip.label}
          title={chip.label}
          className={cn(
            "agent-chip flex size-7 items-center justify-center rounded-pill bg-white ring-2 ring-primary",
            chip.tone
          )}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5">
            <path d={chip.path} />
          </svg>
        </span>
      ))}
    </span>
  );
}

const pullLimit = 4;

function trackPointer(event: React.PointerEvent<HTMLButtonElement>) {
  if (event.pointerType !== "mouse") return;
  const button = event.currentTarget;
  const box = button.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  button.style.setProperty("--spot-x", `${(x * 100).toFixed(1)}%`);
  button.style.setProperty("--spot-y", `${(y * 100).toFixed(1)}%`);
  button.style.setProperty("--pull-x", `${((x - 0.5) * pullLimit * 2).toFixed(2)}px`);
  button.style.setProperty("--pull-y", `${((y - 0.5) * pullLimit).toFixed(2)}px`);
}

function releasePointer(event: React.PointerEvent<HTMLButtonElement>) {
  event.currentTarget.style.setProperty("--pull-x", "0px");
  event.currentTarget.style.setProperty("--pull-y", "0px");
}

function useCopied() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(agentPrompt);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };
  return { copied, copy };
}

export function StartWithAgent({ className }: { className?: string }) {
  const { copied, copy } = useCopied();
  return (
    <div className={cn("flex flex-col items-start", className)}>
      <button
        type="button"
        onClick={copy}
        onPointerMove={trackPointer}
        onPointerLeave={releasePointer}
        data-copied={copied || undefined}
        className="agent-start relative isolate flex h-11 items-center gap-3 rounded-pill bg-primary py-1.5 pr-4 pl-2 font-heading text-sm font-medium text-primary-foreground shadow-[0_1px_2px_rgb(0_0_0/0.12),inset_0_1px_0_rgb(255_255_255/0.14)] locus-focus-ring"
      >
        <span aria-hidden className="agent-aurora" />
        <span aria-hidden className="agent-spot" />
        <AgentChips />
        <span className="agent-label grid whitespace-nowrap">
          <span className="agent-label-idle" aria-hidden={copied || undefined}>
            Start with an agent
          </span>
          <span className="agent-label-done" aria-hidden={!copied || undefined}>
            Prompt copied
          </span>
        </span>
        <span aria-hidden className="agent-copy-icon grid size-4">
          <CopyIcon weight="bold" className="size-4 opacity-70" />
          <CheckIcon weight="bold" className="size-4" />
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Prompt copied. Paste it into your agent." : ""}
      </span>
    </div>
  );
}
