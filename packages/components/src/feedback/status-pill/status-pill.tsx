"use client";

import type * as React from "react";
import { cn } from "../../cn";
import { RollingText } from "../../motion/rolling-text";
import { useMeasuredWidth } from "../../motion/use-measured-width";
import { type Status, StatusIcon } from "./status-icons";

const tones: Record<Status, string> = {
  idle: "bg-secondary text-secondary-foreground",
  working: "bg-secondary text-secondary-foreground",
  done: "bg-secondary text-secondary-foreground",
  error: "bg-secondary text-destructive",
};

const sizes = {
  sm: "h-control-sm text-xs [--status-inset:0.75rem]",
  default: "h-control text-sm [--status-inset:1rem]",
};

type StatusPillProps = Omit<React.ComponentProps<"button">, "children"> & {
  status?: Status;
  label: string;
  icon?: React.ReactNode;
  size?: keyof typeof sizes;
  action?: React.ReactNode;
};

function StatusPill({
  status = "idle",
  label,
  icon,
  size = "default",
  action,
  className,
  style,
  disabled,
  ...props
}: StatusPillProps) {
  const [contentRef, width] = useMeasuredWidth<HTMLSpanElement>();
  const busy = status === "working";
  return (
    <span
      data-slot="status-pill"
      data-status={status}
      className="inline-flex items-center gap-1.5 rounded-pill bg-surface p-1 shadow-[0_0_0_1px_color-mix(in_oklch,var(--locus-foreground)_7%,transparent),0_6px_16px_-6px_color-mix(in_oklch,var(--locus-foreground)_12%,transparent)]"
    >
      <button
        type="button"
        aria-busy={busy || undefined}
        disabled={disabled || busy}
        className={cn(
          "inline-flex shrink-0 items-center justify-center overflow-clip rounded-pill font-heading font-medium whitespace-nowrap locus-focus-ring transition-[width,background-color,color,scale] duration-[280ms] ease-locus-out [overflow-clip-margin:0.25rem] active:not-disabled:scale-[0.97] motion-reduce:active:scale-100 disabled:cursor-default disabled:not-aria-busy:opacity-50 motion-reduce:transition-[background-color,color]",
          tones[status],
          sizes[size],
          className
        )}
        style={{ width, ...style }}
        {...props}
      >
        <span
          ref={contentRef}
          aria-live="polite"
          className="inline-flex shrink-0 items-center gap-2 px-(--status-inset)"
        >
          <StatusIcon status={status} icon={icon} />
          <RollingText text={label} direction={1} />
        </span>
      </button>
      {action ? (
        <span
          data-slot="status-pill-action"
          className="grid grid-cols-[1fr] transition-[grid-template-columns,opacity,scale,filter] duration-[280ms] ease-locus-out starting:grid-cols-[0fr] starting:scale-50 starting:opacity-0 starting:blur-[4px] motion-reduce:transition-opacity motion-reduce:starting:scale-100 motion-reduce:starting:blur-none"
        >
          <span className="flex min-w-0 overflow-clip [overflow-clip-margin:0.25rem]">
            {action}
          </span>
        </span>
      ) : null}
    </span>
  );
}

export { type Status as StatusPillStatus, StatusPill, type StatusPillProps };
