import { type ScheduleEvent, WeekCalendar, weekDates } from "@locusgraph/components";
import type * as React from "react";
import {
  sampleEvents,
  sampleNow,
  sampleWeekStart,
} from "../../../patterns/workspace/calendar/calendar-data";
import { CalendarEventDetails } from "../../../patterns/workspace/calendar/calendar-event-details";
import { defineDemo, select, toggle } from "../../../registry/define-demo";

const dayCounts = ["5", "7"] as const;

function renderDetails(event: ScheduleEvent, close: () => void) {
  return <CalendarEventDetails event={event} close={close} locale="en-GB" onJoin={close} />;
}

function Kinds() {
  const kinds: ScheduleEvent[] = [
    { id: "meeting", title: "Meeting", date: "2026-12-03", start: 540, end: 600 },
    {
      id: "external",
      title: "External",
      date: "2026-12-03",
      start: 615,
      end: 675,
      kind: "external",
    },
    {
      id: "focus",
      title: "Focus, placed",
      date: "2026-12-03",
      start: 690,
      end: 780,
      kind: "focus",
      placed: true,
      flexible: true,
    },
    { id: "habit", title: "Habit", date: "2026-12-03", start: 795, end: 840, kind: "habit" },
    { id: "booking", title: "Booking", date: "2026-12-03", start: 855, end: 915, kind: "booking" },
    {
      id: "custom",
      title: "Other calendar",
      date: "2026-12-03",
      start: 930,
      end: 990,
      color: "var(--locus-warn)",
    },
  ];
  return (
    <div className="w-[22rem] max-w-full">
      <WeekCalendar
        dates={["2026-12-03"]}
        events={kinds}
        now={sampleNow}
        locale="en-GB"
        hourHeight={56}
      />
    </div>
  );
}

function Overlaps() {
  return (
    <div className="w-[36rem] max-w-full">
      <WeekCalendar
        dates={["2026-12-03", "2026-12-04"]}
        events={sampleEvents}
        now={sampleNow}
        locale="en-GB"
        renderDetails={renderDetails}
        style={{ "--week-calendar-height": "28rem" } as React.CSSProperties}
      />
    </div>
  );
}

export default defineDemo({
  title: "Week Calendar",
  isNew: true,
  description:
    "A week as a time grid: hatched off-hours and weekends, a now line on today, overlapping events side by side and quiet cards that open their details. Hover a free slot to see where a new event lands; click it to create one.",
  controls: {
    days: select(dayCounts),
    details: toggle(true),
    create: toggle(true),
  },
  expectedPreviewHeight: 760,
  playground: ({ days, details, create }) => (
    <div className="w-[56rem] max-w-full">
      <WeekCalendar
        dates={weekDates(sampleWeekStart, Number(days))}
        events={sampleEvents}
        now={sampleNow}
        locale="en-GB"
        renderDetails={details ? renderDetails : undefined}
        onCreate={create ? () => {} : undefined}
      />
    </div>
  ),
  code: ({ days, details, create }) =>
    `<WeekCalendar\n  dates={weekDates("2026-11-30", ${days})}\n  events={events}\n  now={now}${details ? "\n  renderDetails={(event, close) => <EventDetails event={event} close={close} />}" : ""}${create ? "\n  onCreate={({ date, start }) => openNewMeeting(date, start)}" : ""}\n/>`,
  props: [
    { name: "dates", type: "string[]" },
    { name: "events", type: "ScheduleEvent[]" },
    { name: "now", type: "Date", defaultValue: "new Date()" },
    { name: "locale", type: "string" },
    { name: "dayStart", type: "number", defaultValue: "480" },
    { name: "dayEnd", type: "number", defaultValue: "1140" },
    { name: "workStart", type: "number", defaultValue: "540" },
    { name: "workEnd", type: "number", defaultValue: "1050" },
    { name: "hourHeight", type: "number", defaultValue: "72" },
    { name: "isDimmed", type: "(event: ScheduleEvent) => boolean" },
    { name: "openEventId", type: "string | null" },
    { name: "defaultOpenEventId", type: "string | null", defaultValue: "null" },
    { name: "onOpenEventChange", type: "(id: string | null) => void" },
    { name: "renderDetails", type: "(event: ScheduleEvent, close: () => void) => ReactNode" },
    { name: "onSelect", type: "(event: ScheduleEvent) => void" },
    { name: "onCreate", type: "(slot: { date: string; start: number }) => void" },
    {
      name: "ScheduleEvent.kind",
      type: "meeting | external | focus | habit | booking | task",
      defaultValue: "meeting",
    },
    { name: "ScheduleEvent.color", type: "string" },
    { name: "ScheduleEvent.flexible", type: "boolean" },
    { name: "ScheduleEvent.placed", type: "boolean" },
    { name: "ScheduleEvent.warning", type: "string" },
  ],
  examples: {
    Kinds: {
      description:
        "Each kind takes a state colour: meetings interactive, external grey, focus memory, bookings good and habits hatched. A dashed edge means flexible; `color` sets another calendar's hue.",
      component: Kinds,
    },
    Overlaps: {
      description:
        "Two meetings that overlap split the column. A warning glyph marks one that runs straight into the next. Set `--week-calendar-height` to fit the grid to its space.",
      component: Overlaps,
    },
  },
});
