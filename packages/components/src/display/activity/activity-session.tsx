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
      className="size-3 shrink-0 fill-(--activity-color) transition-[rotate] duration-300 ease-in-out group-hover/session:rotate-30 group-data-open/session:rotate-60 motion-reduce:transition-none"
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
        className="flex h-[45px] w-full cursor-pointer items-center pr-6 pl-[23px] text-left locus-focus-ring"
      >
        <SessionFlower />
        <span className="ml-3.5 min-w-0 flex-1 truncate text-sm text-foreground">{title}</span>
        {time ? (
          <span className="ml-3 shrink-0 text-xs text-foreground/40 tabular-nums">{time}</span>
        ) : null}
      </button>
      <div
        id={contentId}
        inert={!open}
        data-slot="activity-session-content"
        className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-in-out group-data-open/session:grid-rows-[1fr] group-data-open/session:opacity-100 motion-reduce:transition-opacity"
      >
        <div className="flex min-h-0 gap-1.5 overflow-hidden">
          <span
            aria-hidden
            data-slot="activity-session-bar"
            className="my-1 ml-7 w-0.5 shrink-0 origin-top scale-y-0 rounded-lg bg-(--activity-color) transition-[scale] duration-300 ease-in-out group-data-open/session:scale-y-100 motion-reduce:transition-none"
          />
          <ul className="mr-6 flex min-w-0 flex-1 flex-col">{children}</ul>
        </div>
      </div>
    </li>
  );
}

export { ActivitySession, type ActivitySessionProps, activityColors };
