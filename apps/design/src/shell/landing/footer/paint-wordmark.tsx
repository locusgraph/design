import { Check as CheckIcon } from "@phosphor-icons/react/ssr";
import { useRef, useState } from "react";
import { usePaintWordmark } from "./use-paint-wordmark";

function PaintStatus({ approved }: { approved: boolean }) {
  return (
    <span className="paint-status grid" data-approved={approved || undefined}>
      <span className="paint-status-draft flex items-center gap-2" aria-hidden={approved}>
        <span
          aria-hidden
          className="paint-status-dot size-1.5 rounded-pill bg-[var(--brand-brush)]"
        />
        Drafted by the agent · waiting for you
      </span>
      <span className="paint-status-done flex items-center gap-2" aria-hidden={!approved}>
        <CheckIcon weight="bold" aria-hidden className="size-3 text-[var(--brand-brush)]" />
        Approved by you · just now
      </span>
    </span>
  );
}

export function PaintWordmark() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [approved, setApproved] = useState(false);
  usePaintWordmark(canvas, () => setApproved(true));
  return (
    <div data-slot="paint-wordmark" className="flex flex-col gap-5">
      <div className="paint-surface relative w-full select-none">
        <canvas ref={canvas} aria-hidden className="block w-full" />
      </div>
      <div className="flex items-center justify-between gap-6 font-mono text-[0.6875rem] text-faint">
        <PaintStatus approved={approved} />
        <span aria-hidden className="hidden sm:inline">
          Move across the mark to paint it
        </span>
      </div>
    </div>
  );
}
