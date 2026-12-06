"use client";

import { Plus as PlusIcon } from "@phosphor-icons/react/ssr";
import * as React from "react";
import type { ScheduleEvent, ScheduleSlot } from "../model/schedule-event";
import {
  type DayWindow,
  offHoursFor,
  placeOverlappingEvents,
  slotAt,
} from "../model/schedule-layout";
import { formatScheduleClock, isWeekend } from "../model/schedule-time";
import { ScheduleEventCard, type ScheduleEventCardProps } from "./schedule-event-card";

type ScheduleDayColumnProps = Pick<ScheduleEventCardProps, "renderDetails" | "onSelect"> & {
  date: string;
  events: ScheduleEvent[];
  dayWindow: DayWindow;
  hourHeight: number;
  nowMinutes?: number;
  past?: boolean;
  isDimmed?: (event: ScheduleEvent) => boolean;
  openEventId: string | null;
  onOpenEventChange: (id: string | null) => void;
  onCreate?: (slot: ScheduleSlot) => void;
};

const offHoursPattern =
  "repeating-linear-gradient(135deg, transparent 0 7px, color-mix(in oklab, var(--locus-foreground) 7%, transparent) 7px 8px)";

function hourLines(hourHeight: number) {
  return `repeating-linear-gradient(to bottom, var(--locus-border) 0 1px, transparent 1px ${hourHeight}px)`;
}

function startsOnEvent(event: React.SyntheticEvent<HTMLDivElement>) {
  const target = event.target;
  if (!(target instanceof Node) || !event.currentTarget.contains(target)) return true;
  return target instanceof Element && !!target.closest("[data-slot=schedule-event]");
}

function hourLinesOffset(dayStart: number, hourHeight: number) {
  const firstHour = Math.ceil(dayStart / 60) * 60;
  return ((firstHour - dayStart) / 60) * hourHeight;
}

function ScheduleDayColumn({
  date,
  events,
  dayWindow,
  hourHeight,
  nowMinutes,
  past,
  isDimmed,
  openEventId,
  onOpenEventChange,
  onCreate,
  renderDetails,
  onSelect,
}: ScheduleDayColumnProps) {
  const [hoverSlot, setHoverSlot] = React.useState<number | null>(null);
  const toY = (minutes: number) => ((minutes - dayWindow.dayStart) / 60) * hourHeight;
  const slotFromPointer = (
    event: React.PointerEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement>
  ) =>
    slotAt(event.clientY - event.currentTarget.getBoundingClientRect().top, hourHeight, dayWindow);
  const showNow =
    nowMinutes !== undefined && nowMinutes >= dayWindow.dayStart && nowMinutes <= dayWindow.dayEnd;

  return (
    <div
      data-slot="schedule-day"
      data-past={past ? "" : undefined}
      data-weekend={isWeekend(date) ? "" : undefined}
      className="relative border-l border-border"
      style={{
        backgroundImage: hourLines(hourHeight),
        backgroundPositionY: hourLinesOffset(dayWindow.dayStart, hourHeight),
      }}
      onPointerMove={(pointer) => {
        if (!onCreate || startsOnEvent(pointer)) return setHoverSlot(null);
        setHoverSlot(slotFromPointer(pointer));
      }}
      onPointerLeave={() => setHoverSlot(null)}
      onClick={(click) => {
        if (!onCreate || startsOnEvent(click)) return;
        onCreate({ date, start: slotFromPointer(click) });
      }}
    >
      {offHoursFor(date, dayWindow).map(([from, to]) => (
        <div
          key={from}
          aria-hidden
          className="pointer-events-none absolute inset-x-0"
          style={{ top: toY(from), height: toY(to) - toY(from), backgroundImage: offHoursPattern }}
        />
      ))}
      {hoverSlot === null ? null : (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-1 flex items-center gap-1 rounded-lg bg-muted px-2.5 text-xs text-muted-foreground tabular-nums [@media(hover:none)]:hidden"
          style={{ top: toY(hoverSlot) + 2, height: hourHeight / 2 - 4 }}
        >
          <PlusIcon weight="bold" aria-hidden className="size-3" />
          {formatScheduleClock(hoverSlot)}
        </div>
      )}
      {placeOverlappingEvents(events).map(({ event, column, columns }) => (
        <ScheduleEventCard
          key={event.id}
          event={event}
          column={column}
          columns={columns}
          top={toY(event.start) + 2}
          height={Math.max(20, toY(event.end) - toY(event.start) - 4)}
          dimmed={isDimmed?.(event)}
          open={openEventId === event.id}
          onOpenChange={(open) => onOpenEventChange(open ? event.id : null)}
          renderDetails={renderDetails}
          onSelect={onSelect}
        />
      ))}
      {showNow ? (
        <div
          role="img"
          aria-label={`Now, ${formatScheduleClock(nowMinutes)}`}
          className="pointer-events-none absolute -left-px right-0 z-4 h-0 border-t-[1.5px] border-destructive"
          style={{ top: toY(nowMinutes) }}
        >
          <span className="absolute -top-[4.5px] -left-1 size-1.75 rounded-pill bg-destructive" />
        </div>
      ) : null}
    </div>
  );
}

export { ScheduleDayColumn, type ScheduleDayColumnProps };
