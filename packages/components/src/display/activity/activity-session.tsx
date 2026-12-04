"use client";

import type * as React from "react";
import { useId, useState } from "react";
import { cn } from "../../cn";

const activityColors = {
  rose: "#FFB5C2",
  coral: "#FFA48F",
  peach: "#FBC4B0",
  blush: "#FFCFED",
  amber: "#FFCF7B",
} as const;

const petalAngles = [0, 60, 120, 180, 240, 300];

function SessionFlower() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      data-slot="activity-session-mark"
      className="size-3 shrink-0 fill-(--activity-color) transition-[rotate] duration-250 ease-(--ease-locus-in-out) [@media(hover:hover)_and_(pointer:fine)]:group-hover/session-trigger:rotate-30 group-data-open/session:rotate-60 motion-reduce:transition-none"
    >
      {petalAngles.map((angle) => (
        <circle
          key={angle}
          cx={6 + 3 * Math.cos((angle * Math.PI) / 180)}
          cy={6 + 3 * Math.sin((angle * Math.PI) / 180)}
          r={2.6}
        />
      ))}
      <circle cx={6} cy={6} r={3} />
    </svg>
  );
}

type ActivitySessionProps = Omit<React.ComponentProps<"li">, "title"> & {
  title: React.ReactNode;
  time?: React.ReactNode;
  color?: string;
  defaultOpen?: boolean;
};

function ActivitySession({
  title,
  time,
  color = activityColors.rose,
  defaultOpen = false,
  className,
  style,
  children,
  ...props
}: ActivitySessionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();
  return (
    <li
      data-slot="activity-session"
      data-open={open || undefined}
      className={cn("group/session flex flex-col", className)}
      style={{ "--activity-color": color, ...style } as React.CSSProperties}
      {...props}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((current) => !current)}
        data-slot="activity-session-trigger"
        className="group/session-trigger flex h-[45px] w-full cursor-pointer items-center pr-6 pl-[23px] text-left transition-colors duration-150 ease-locus-out locus-focus-ring-inset [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent active:bg-foreground/10"
      >
        <SessionFlower />
        <span className="ml-3.5 min-w-0 flex-1 truncate text-sm text-foreground">{title}</span>
        {time ? (
          <span className="ml-3 shrink-0 text-xs text-foreground/40 tabular-nums transition-colors duration-150 ease-locus-out [@media(hover:hover)_and_(pointer:fine)]:group-hover/session-trigger:text-foreground/70">
            {time}
          </span>
        ) : null}
      </button>
      <div
        id={contentId}
        inert={!open}
        data-slot="activity-session-content"
        className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-200 ease-(--ease-locus-in-out) group-data-open/session:grid-rows-[1fr] group-data-open/session:duration-250 motion-reduce:transition-none"
      >
        <div className="flex min-h-0 gap-1.5 overflow-hidden">
          <span
            aria-hidden
            data-slot="activity-session-bar"
            className="my-1 ml-7 w-0.5 shrink-0 origin-top scale-y-0 rounded-lg bg-(--activity-color) transition-[scale] duration-200 ease-(--ease-locus-in-out) group-data-open/session:scale-y-100 group-data-open/session:duration-250 motion-reduce:transition-none"
          />
          <ul className="mr-6 flex min-w-0 flex-1 translate-y-1 flex-col opacity-0 blur-[2px] transition-[opacity,translate,filter] duration-120 ease-locus-out group-data-open/session:translate-y-0 group-data-open/session:opacity-100 group-data-open/session:blur-none group-data-open/session:delay-80 group-data-open/session:duration-220 motion-reduce:translate-y-0 motion-reduce:blur-none motion-reduce:transition-opacity">
            {children}
          </ul>
        </div>
      </div>
    </li>
  );
}

export { ActivitySession, type ActivitySessionProps, activityColors };
