"use client";

import type * as React from "react";
import { cn } from "../cn";

const trayRule = "border border-input bg-surface dark:bg-input/30";

const trayLift =
  "transition-[border-color,box-shadow,scale] duration-200 ease-locus-out has-[button:active:not(:disabled)]:scale-[0.98] motion-reduce:has-[button:active:not(:disabled)]:scale-100 [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground/25 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_1px_2px_rgb(0_0_0/0.04),0_6px_14px_-8px_rgb(0_0_0/0.18)]";

const trayKey =
  "rounded-none bg-transparent shadow-none locus-focus-ring-inset hover:bg-transparent active:not-disabled:scale-100 active:not-disabled:bg-transparent [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:hover:bg-accent/50 dark:active:not-disabled:bg-accent/70";

function MorphTray({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="morph-tray"
      className={cn(
        "inline-flex w-fit items-stretch overflow-clip rounded-pill",
        trayRule,
        trayLift,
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

const cellMotion = {
  shown:
    "[transition:width_320ms_var(--ease-locus-drawer),opacity_220ms_var(--ease-locus-out)_90ms,filter_220ms_var(--ease-locus-out)_90ms,scale_220ms_var(--ease-locus-out)_90ms]",
  late: "[transition:width_320ms_var(--ease-locus-drawer),opacity_220ms_var(--ease-locus-out)_150ms,filter_220ms_var(--ease-locus-out)_150ms,scale_220ms_var(--ease-locus-out)_150ms]",
  hidden:
    "[transition:width_320ms_var(--ease-locus-drawer),opacity_120ms_var(--ease-locus-out),filter_120ms_var(--ease-locus-out),scale_120ms_var(--ease-locus-out)]",
};

function MorphCell({ shown, width, spaced, late, className, style, ...props }: MorphCellProps) {
  return (
    <span
      data-slot="morph-cell"
      data-shown={shown || undefined}
      inert={!shown}
      className={cn(
        "flex shrink-0 overflow-clip motion-reduce:[transition-property:opacity] [&>*]:shrink-0",
        shown ? cellMotion[late ? "late" : "shown"] : cellMotion.hidden,
        !shown &&
          "scale-[0.96] opacity-0 blur-[2px] motion-reduce:scale-100 motion-reduce:blur-none",
        spaced && "shadow-[inset_1px_0_0_var(--locus-border)]",
        className
      )}
      style={{ width: shown ? width : "0px", ...style }}
      {...props}
    />
  );
}

function faceClasses(shown: boolean) {
  return cn(
    "col-start-1 row-start-1 transition-[opacity,filter,scale] ease-locus-out motion-reduce:transition-opacity",
    shown ? "delay-75 duration-200" : "duration-150",
    !shown &&
      "pointer-events-none scale-[0.96] opacity-0 blur-[2px] motion-reduce:scale-100 motion-reduce:blur-none"
  );
}

export { faceClasses, MorphCell, MorphTray, trayKey, trayRule };
