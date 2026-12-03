"use client";

import type * as React from "react";
import { cn } from "../cn";

const trayShadow =
  "shadow-[0_0_0_1px_color-mix(in_oklch,var(--locus-foreground)_7%,transparent),0_1px_1px_color-mix(in_oklch,var(--locus-foreground)_4%,transparent),0_6px_16px_-6px_color-mix(in_oklch,var(--locus-foreground)_12%,transparent)]";

function MorphTray({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="morph-tray"
      className={cn(
        "inline-flex w-fit items-center rounded-pill bg-surface p-1",
        trayShadow,
        className
      )}
      {...props}
    />
  );
}

type MorphCellProps = React.ComponentProps<"span"> & {
  shown: boolean;
  width: string;
  spaced?: boolean;
  late?: boolean;
};

function MorphCell({ shown, width, spaced, late, className, style, ...props }: MorphCellProps) {
  return (
    <span
      data-slot="morph-cell"
      data-shown={shown || undefined}
      inert={!shown}
      className={cn(
        "flex shrink-0 overflow-clip transition-[width,margin,opacity,scale,filter] duration-[280ms] ease-out [overflow-clip-margin:0.25rem] motion-reduce:transition-[width,margin,opacity] [&>*]:shrink-0",
        !shown && "scale-50 opacity-0 blur-[4px] motion-reduce:scale-100 motion-reduce:blur-none",
        shown && spaced && "ml-1.5",
        shown && late && "delay-[60ms]",
        className
      )}
      style={{ width: shown ? width : "0px", ...style }}
      {...props}
    />
  );
}

function faceClasses(shown: boolean) {
  return cn(
    "col-start-1 row-start-1 transition-[opacity,filter,scale] duration-200 ease-out motion-reduce:transition-opacity",
    !shown &&
      "pointer-events-none scale-90 opacity-0 blur-[2px] motion-reduce:scale-100 motion-reduce:blur-none"
  );
}

export { faceClasses, MorphCell, MorphTray, trayShadow };
