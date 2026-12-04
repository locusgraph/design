"use client";

import { Plant as SproutIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { useLayoutEffect, useRef } from "react";
import { cn } from "../../cn";

const hairline =
  "[--activity-hairline:color-mix(in_oklch,var(--locus-foreground)_6%,var(--locus-background))]";

type ActivityTimelineProps = React.ComponentProps<"div"> & {
  startAt?: "start" | "end";
};

function ActivityTimeline({ startAt = "end", className, ...props }: ActivityTimelineProps) {
  const scroller = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = scroller.current;
    if (element) {
      element.scrollLeft = startAt === "end" ? element.scrollWidth : 0;
    }
  }, [startAt]);

  return (
    <div
      ref={scroller}
      role="group"
      tabIndex={0}
      data-slot="activity-timeline"
      className={cn(
        "relative flex h-[480px] w-full snap-x snap-proximity overflow-x-auto overflow-y-hidden overscroll-x-contain border-y bg-background locus-scrollbar-none locus-focus-ring-inset [mask-image:linear-gradient(90deg,transparent,black_2.5rem,black_calc(100%-2.5rem),transparent)] focus-visible:[mask-image:none] [border-image:linear-gradient(90deg,var(--locus-background),color-mix(in_oklch,var(--locus-foreground)_14%,var(--locus-background)),var(--locus-background))_1]",
        hairline,
        className
      )}
      {...props}
    />
  );
}

type ActivityDayProps = React.ComponentProps<"section"> & {
  date: React.ReactNode;
  year?: React.ReactNode;
  empty?: React.ReactNode;
};

function hasChildren(children: React.ReactNode) {
  return Array.isArray(children) ? children.some(Boolean) : Boolean(children);
}

function ActivityDay({ date, year, empty, className, children, ...props }: ActivityDayProps) {
  return (
    <section
      data-slot="activity-day"
      className={cn(
        "flex max-h-full w-[300px] shrink-0 flex-col overflow-x-hidden overflow-y-auto locus-scrollbar-none first:box-content first:pl-[calc(50%-150px)] last:box-content last:pr-[calc(50%-150px)]",
        className
      )}
      {...props}
    >
      <h3
        data-slot="activity-day-title"
        className="sticky top-0 z-10 m-0 w-full border-b border-(--activity-hairline) bg-background py-4 text-center text-sm font-medium text-foreground"
      >
        {date}
        {year ? (
          <span className="pl-2 text-xs font-normal text-foreground/40 tabular-nums">{year}</span>
        ) : null}
      </h3>
      <ol
        data-slot="activity-day-sessions"
        className="flex flex-1 snap-center flex-col border-l border-(--activity-hairline) py-5 in-[[data-slot=activity-day]:last-child]:border-r [&>li:last-child]:mb-10"
      >
        {hasChildren(children) ? (
          children
        ) : (
          <li className="flex h-[45px] items-center justify-center text-good">
            {empty ?? <SproutIcon weight="fill" aria-label="Nothing yet" className="size-4" />}
          </li>
        )}
      </ol>
    </section>
  );
}

export { ActivityDay, type ActivityDayProps, ActivityTimeline, type ActivityTimelineProps };
