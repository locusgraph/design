"use client";

import {
  addScheduleDays,
  formatScheduleDuration,
  type ScheduleEvent,
  type ScheduleSlot,
  toScheduleDate,
  WeekAgenda,
  WeekCalendar,
  weekDates,
  weekStartOf,
} from "@locusgraph/components";
import * as React from "react";
import {
  type CalendarEventDetails as Details,
  sampleEvents,
  sampleNow,
} from "./calendar/calendar-data";
import { CalendarEventDetails } from "./calendar/calendar-event-details";
import {
  type CalendarDayCount,
  CalendarToolbar,
  type CalendarView,
} from "./calendar/calendar-toolbar";

export type CalendarPageProps = {
  events?: Details[];
  now?: Date;
  locale?: string;
  defaultView?: CalendarView;
  defaultDayCount?: CalendarDayCount;
  onCreate?: (slot: ScheduleSlot) => void;
  onRemove?: (event: ScheduleEvent) => void;
};

function rangeLabel(dates: string[], locale?: string) {
  const first = new Date(`${dates[0]}T00:00:00`);
  const last = new Date(`${dates.at(-1)}T00:00:00`);
  const short = { day: "numeric", month: "short" } as const;
  return `${first.toLocaleDateString(locale, short)} – ${last.toLocaleDateString(locale, { ...short, year: "numeric" })}`;
}

function matchesQuery(event: Details, query: string) {
  if (!query) return true;
  const haystack = [event.title, event.where, ...(event.attendees ?? [])].join(" ").toLowerCase();
  return haystack.includes(query);
}

function minutesOf(events: Details[], kinds: Details["kind"][]) {
  return events
    .filter((event) => kinds.includes(event.kind ?? "meeting"))
    .reduce((total, event) => total + event.end - event.start, 0);
}

function WeekTotals({ events }: { events: Details[] }) {
  const meetings = minutesOf(events, ["meeting", "external", "booking"]);
  const focus = minutesOf(events, ["focus"]);
  return (
    <dl className="grid grid-cols-2 divide-x divide-border ring-1 ring-border">
      <div className="flex flex-col gap-1 px-4 py-3">
        <dt className="locus-eyebrow">In meetings</dt>
        <dd className="text-lg font-semibold tabular-nums">{formatScheduleDuration(meetings)}</dd>
      </div>
      <div className="flex flex-col gap-1 px-4 py-3">
        <dt className="locus-eyebrow">Focus planned</dt>
        <dd className="text-lg font-semibold tabular-nums">
          {formatScheduleDuration(focus)}
          <span className="ml-2 text-xs font-normal text-muted-foreground">goal 6 h</span>
        </dd>
      </div>
    </dl>
  );
}

function ignore() {}

export function CalendarPage({
  events: initialEvents = sampleEvents,
  now = sampleNow,
  locale = "en-GB",
  defaultView = "grid",
  defaultDayCount = "5",
  onCreate = ignore,
  onRemove = ignore,
}: CalendarPageProps) {
  const thisWeek = weekStartOf(toScheduleDate(now));
  const [events, setEvents] = React.useState(initialEvents);
  const [weekStart, setWeekStart] = React.useState(thisWeek);
  const [view, setView] = React.useState(defaultView);
  const [dayCount, setDayCount] = React.useState(defaultDayCount);
  const [query, setQuery] = React.useState("");
  const [openId, setOpenId] = React.useState<string | null>(null);
  const dates = weekDates(weekStart, Number(dayCount));
  const weekEvents = events.filter(
    (event) => event.date >= weekStart && event.date < addScheduleDays(weekStart, 7)
  );
  const search = query.trim().toLowerCase();
  const isDimmed = search
    ? (event: ScheduleEvent) => !matchesQuery(event as Details, search)
    : undefined;
  const remove = (event: ScheduleEvent) => {
    setEvents((current) => current.filter((entry) => entry.id !== event.id));
    setOpenId(null);
    onRemove(event);
  };
  const showInGrid = (event: ScheduleEvent) => {
    setView("grid");
    setOpenId(event.id);
  };
  const renderDetails = (event: ScheduleEvent, close: () => void) => (
    <CalendarEventDetails
      event={event as Details}
      close={close}
      locale={locale}
      onJoin={close}
      onPin={close}
      onRemove={remove}
    />
  );

  return (
    <div className="flex w-full flex-col gap-6 bg-background">
      <header className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold tracking-[-0.02em]">Calendar</h1>
        <p className="text-sm text-muted-foreground">
          Your meetings, with focus time planned around them.
        </p>
      </header>
      <CalendarToolbar
        rangeLabel={rangeLabel(dates, locale)}
        atToday={weekStart === thisWeek}
        query={query}
        matches={
          search
            ? weekEvents.filter(
                (event) => dates.includes(event.date) && matchesQuery(event, search)
              ).length
            : 0
        }
        view={view}
        dayCount={dayCount}
        onToday={() => setWeekStart(thisWeek)}
        onStep={(direction) => setWeekStart(addScheduleDays(weekStart, direction * 7))}
        onQueryChange={setQuery}
        onViewChange={setView}
        onDayCountChange={setDayCount}
        onNewMeeting={() => onCreate({ date: toScheduleDate(now), start: 15 * 60 })}
      />
      {view === "grid" ? (
        <WeekCalendar
          dates={dates}
          events={events}
          now={now}
          locale={locale}
          isDimmed={isDimmed}
          openEventId={openId}
          onOpenEventChange={setOpenId}
          renderDetails={renderDetails}
          onCreate={onCreate}
        />
      ) : (
        <WeekAgenda
          dates={dates}
          events={events}
          now={now}
          locale={locale}
          isDimmed={isDimmed}
          onSelect={showInGrid}
        />
      )}
      <WeekTotals events={weekEvents} />
    </div>
  );
}
