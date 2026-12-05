import * as React from "react";
import { cn } from "../../../cn";
import { type ScheduleEvent, scheduleEventHue } from "../model/schedule-event";
import { formatDate, formatScheduleClock, formatScheduleDuration } from "../model/schedule-time";

type ScheduleAgendaDayProps = {
  date: string;
  events: ScheduleEvent[];
  today: string;
  nowMinutes: number;
  locale?: string;
  todayLabel?: string;
  emptyLabel?: string;
  isDimmed?: (event: ScheduleEvent) => boolean;
  onSelect?: (event: ScheduleEvent) => void;
};

function dotStyle(event: ScheduleEvent) {
  if (event.kind === "habit") {
    return {
      boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--locus-foreground) 30%, transparent)",
    };
  }
  return { background: scheduleEventHue(event) };
}

function eventMeta(event: ScheduleEvent) {
  const length = formatScheduleDuration(event.end - event.start);
  return event.where ? `${length} · ${event.where}` : length;
}

const rowClassName =
  "grid grid-cols-[2.75rem_0.5rem_minmax(0,1fr)] items-center gap-2 py-1 text-[0.8125rem]";

function NowLine({ minutes }: { minutes: number }) {
  return (
    <li
      aria-label={`Now, ${formatScheduleClock(minutes)}`}
      className={cn(rowClassName, "text-destructive")}
    >
      <span className="text-[0.6875rem] font-medium tabular-nums">
        {formatScheduleClock(minutes)}
      </span>
      <span className="relative col-span-2 h-px bg-destructive">
        <span className="absolute -top-[2.5px] left-0 size-1.5 rounded-pill bg-destructive" />
      </span>
    </li>
  );
}

function AgendaRow({
  event,
  past,
  current,
  dimmed,
  onSelect,
}: {
  event: ScheduleEvent;
  past: boolean;
  current: boolean;
  dimmed: boolean;
  onSelect?: (event: ScheduleEvent) => void;
}) {
  const content = (
    <>
      <span className="truncate in-data-current:font-semibold">{event.title}</span>
      <span className="ml-auto max-w-1/2 shrink-0 truncate text-xs text-faint tabular-nums">
        {eventMeta(event)}
      </span>
    </>
  );
  const itemClassName =
    "-mx-2 -my-0.75 flex min-w-0 items-baseline gap-2.5 rounded-md px-2 py-0.75 text-left";
  return (
    <li
      data-kind={event.kind ?? "meeting"}
      data-past={past ? "" : undefined}
      data-current={current ? "" : undefined}
      data-dimmed={dimmed ? "" : undefined}
      className={cn(rowClassName, "data-dimmed:opacity-25 data-past:opacity-50")}
    >
      <span className="text-xs text-faint tabular-nums">{formatScheduleClock(event.start)}</span>
      <span aria-hidden className="size-1.5 rounded-pill" style={dotStyle(event)} />
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(event)}
          className={cn(
            itemClassName,
            "locus-focus-ring transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-muted"
          )}
        >
          {content}
        </button>
      ) : (
        <span className={itemClassName}>{content}</span>
      )}
    </li>
  );
}

function ScheduleAgendaDay({
  date,
  events,
  today,
  nowMinutes,
  locale,
  todayLabel = "Today",
  emptyLabel = "Nothing planned.",
  isDimmed,
  onSelect,
}: ScheduleAgendaDayProps) {
  const isToday = date === today;
  const nextIndex = isToday ? events.findIndex((event) => event.end > nowMinutes) : -1;
  const showNowBefore = (index: number, event: ScheduleEvent) =>
    index === nextIndex && event.start > nowMinutes;

  return (
    <section
      data-slot="week-agenda-day"
      data-today={isToday ? "" : undefined}
      data-past={date < today ? "" : undefined}
      className="grid grid-cols-1 gap-2 border-t border-border py-4.5 first:border-t-0 [button+&]:border-t-0 [button+&]:pt-1 first:pt-1 data-past:opacity-55 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-5"
    >
      <h3 className="flex flex-col gap-0.5 pt-1.25 text-sm font-semibold">
        <span className="in-data-today:text-interactive">
          {isToday ? todayLabel : formatDate(date, { weekday: "long" }, locale)}
        </span>
        <span className="text-xs font-normal text-faint tabular-nums">
          {formatDate(date, { day: "numeric", month: "short" }, locale)}
        </span>
      </h3>
      {events.length === 0 ? (
        <p className="pt-1.25 text-[0.8125rem] text-faint">{emptyLabel}</p>
      ) : (
        <ol className="flex flex-col gap-0.5">
          {events.map((event, index) => (
            <React.Fragment key={event.id}>
              {showNowBefore(index, event) ? <NowLine minutes={nowMinutes} /> : null}
              <AgendaRow
                event={event}
                past={date < today || (isToday && event.end <= nowMinutes)}
                current={isToday && event.start <= nowMinutes && event.end > nowMinutes}
                dimmed={!!isDimmed?.(event)}
                onSelect={onSelect}
              />
            </React.Fragment>
          ))}
        </ol>
      )}
    </section>
  );
}

export { ScheduleAgendaDay, type ScheduleAgendaDayProps };
