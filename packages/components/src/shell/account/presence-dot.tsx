import type * as React from "react";
import { cn } from "../../cn";

type Presence = "available" | "away" | "dnd" | "offline";

const presenceTone: Record<Presence, string> = {
  available: "bg-good",
  away: "bg-warn",
  dnd: "bg-destructive",
  offline: "bg-background shadow-[inset_0_0_0_1.5px_var(--locus-faint)]",
};

const presenceLabels: Record<Presence, string> = {
  available: "Available",
  away: "Away",
  dnd: "Do not disturb",
  offline: "Appear offline",
};

type PresenceDotProps = Omit<React.ComponentProps<"span">, "children"> & { presence: Presence };

function PresenceDot({ presence, className, ...props }: PresenceDotProps) {
  return (
    <span
      data-slot="presence-dot"
      data-status={presence}
      aria-hidden
      className={cn(
        "relative inline-grid size-2 shrink-0 place-items-center rounded-pill transition-[background-color,box-shadow] duration-200 ease-locus-out",
        presenceTone[presence],
        className
      )}
      {...props}
    >
      {presence === "dnd" && <span className="h-px w-1 bg-background" />}
    </span>
  );
}

export { type Presence, PresenceDot, presenceLabels };
