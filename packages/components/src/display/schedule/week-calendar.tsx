"use client";

import * as React from "react";
import { cn } from "../../cn";
import { eventsOnDate, type ScheduleEvent } from "./model/schedule-event";
import { type DayWindow, hourMarks } from "./model/schedule-layout";
import { formatDate, formatHour } from "./model/schedule-time";
import { ScheduleDayColumn, type ScheduleDayColumnProps } from "./parts/schedule-day-column";
import { useScheduleNow } from "./use-schedule-now";

type WeekCalendarProps = Omit<React.ComponentProps<"div">, "children"> &
  Pick<ScheduleDayColumnProps, "renderDetails" | "onSelect" | "onCreate" | "isDimmed"> & {
    dates: string[];
    events: ScheduleEvent[];
    now?: Date;
    locale?: string;
    dayStart?: number;
    dayEnd?: number;
    workStart?: number;
    workEnd?: number;
    hourHeight?: number;
    openEventId?: string | null;
    defaultOpenEventId?: string | null;
    onOpenEventChange?: (id: string | null) => void;
  };

const gutter = "4.5rem";

function gridColumns(days: number) {
  return { gridTemplateColumns: `${gutter} repeat(${days}, minmax(0, 1fr))` };
}

function useScrollOnce(scrollTop: number, ready: boolean) {
  const scroller = React.useRef<HTMLDivElement>(null);
  const scrolled = React.useRef(false);
  React.useEffect(() => {
    const node = scroller.current;
    if (scrolled.current || !ready || !node) return;
    scrolled.current = true;
    node.scrollTop = scrollTop;
  }, [scrollTop, ready]);
  return scroller;
}

function WeekCalendar({
  dates,
  events,
  now: nowProp,
  locale,
  dayStart = 480,
  dayEnd = 1140,
  workStart = 540,
  workEnd = 1050,
  hourHeight = 72,
  isDimmed,
  openEventId,
  defaultOpenEventId = null,
  onOpenEventChange,
  renderDetails,
  onSelect,
  onCreate,
  className,
  style,
  ...props
}: WeekCalendarProps) {
  const { today, nowMinutes } = useScheduleNow(nowProp);
  const dayWindow: DayWindow = { dayStart, dayEnd, workStart, workEnd };
  const [ownOpenId, setOwnOpenId] = React.useState(defaultOpenEventId);
  const openId = openEventId === undefined ? ownOpenId : openEventId;
  const changeOpenId = (id: string | null) => {
    setOwnOpenId(id);
    onOpenEventChange?.(id);
  };
  const toY = (minutes: number) => ((minutes - dayStart) / 60) * hourHeight;
  const morning = Math.min(Math.max(nowMinutes - 90, workStart - 30), 840);
  const scroller = useScrollOnce(Math.max(0, toY(morning)), nowMinutes >= 0);

  return (
    <div
      data-slot="week-calendar"
      className={cn("overflow-clip rounded-xl bg-background ring-1 ring-border", className)}
      style={style}
      {...props}
    >
      <div
        className="grid border-b border-border bg-[color-mix(in_oklab,var(--locus-foreground)_2.5%,var(--locus-background))]"
        style={gridColumns(dates.length)}
      >
        <span aria-hidden />
        {dates.map((date) => (
          <div
            key={date}
            data-today={date === today ? "" : undefined}
            data-past={date < today ? "" : undefined}
            className="flex items-center justify-center gap-1.5 border-l border-border py-2.5 text-xs font-medium tracking-[0.04em] text-muted-foreground uppercase data-past:text-faint data-today:font-semibold data-today:text-foreground data-today:shadow-[inset_0_-2px_0_var(--locus-foreground)]"
          >
            <span className="tabular-nums">{formatDate(date, { day: "2-digit" }, locale)}</span>
            <span>{formatDate(date, { weekday: "short" }, locale)}</span>
          </div>
        ))}
      </div>
      <div
        ref={scroller}
        className="max-h-[var(--week-calendar-height,40rem)] overflow-y-auto overscroll-contain"
      >
        <div
          className="relative grid"
          style={{ ...gridColumns(dates.length), height: toY(dayEnd) }}
        >
          <div aria-hidden className="relative">
            {hourMarks(dayStart, dayEnd).map((minutes) =>
              minutes === dayStart ? null : (
                <span
                  key={minutes}
                  className="absolute right-3.5 -translate-y-1/2 text-[0.8125rem] font-medium text-muted-foreground tabular-nums"
                  style={{ top: toY(minutes) }}
                >
                  {formatHour(minutes)}
                </span>
              )
            )}
          </div>
          {dates.map((date) => (
            <ScheduleDayColumn
              key={date}
              date={date}
              events={eventsOnDate(events, date)}
              dayWindow={dayWindow}
              hourHeight={hourHeight}
              nowMinutes={date === today ? nowMinutes : undefined}
              past={date < today}
              isDimmed={isDimmed}
              openEventId={openId}
              onOpenEventChange={changeOpenId}
              renderDetails={renderDetails}
              onSelect={onSelect}
              onCreate={onCreate}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export { WeekCalendar, type WeekCalendarProps };
