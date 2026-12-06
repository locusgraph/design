import { WeekAgenda, weekDates } from "@locusgraph/components";
import {
  sampleEvents,
  sampleNow,
  sampleWeekStart,
} from "../../../patterns/workspace/calendar/calendar-data";
import { defineDemo, select, toggle } from "../../../registry/define-demo";

const dayCounts = ["5", "7"] as const;

function Search() {
  return (
    <WeekAgenda
      dates={weekDates(sampleWeekStart, 5)}
      events={sampleEvents}
      now={sampleNow}
      locale="en-GB"
      isDimmed={(event) => !event.title.toLowerCase().includes("review")}
    />
  );
}

function WeekDone() {
  return (
    <WeekAgenda dates={weekDates("2026-11-23", 5)} events={[]} now={sampleNow} locale="en-GB" />
  );
}

export default defineDemo({
  title: "Week Agenda",
  isNew: true,
  description:
    "The same week as a calm list, one day under another: time, a coloured dot and the title, with the length and place on the right. Earlier days fold away and a red line marks now between what's done and what's next.",
  controls: {
    days: select(dayCounts),
    showPast: toggle(false),
  },
  playground: ({ days, showPast }) => (
    <WeekAgenda
      key={`${days}-${showPast}`}
      dates={weekDates(sampleWeekStart, Number(days))}
      events={sampleEvents}
      now={sampleNow}
      locale="en-GB"
      defaultShowPast={showPast}
      onSelect={() => {}}
    />
  ),
  code: ({ days, showPast }) =>
    `<WeekAgenda\n  dates={weekDates("2026-11-30", ${days})}\n  events={events}\n  now={now}${showPast ? "\n  defaultShowPast" : ""}\n  onSelect={(event) => openInGrid(event)}\n/>`,
  props: [
    { name: "dates", type: "string[]" },
    { name: "events", type: "ScheduleEvent[]" },
    { name: "now", type: "Date", defaultValue: "new Date()" },
    { name: "locale", type: "string" },
    { name: "isDimmed", type: "(event: ScheduleEvent) => boolean" },
    { name: "onSelect", type: "(event: ScheduleEvent) => void" },
    { name: "showPast", type: "boolean" },
    { name: "defaultShowPast", type: "boolean", defaultValue: "false" },
    { name: "onShowPastChange", type: "(showPast: boolean) => void" },
    { name: "todayLabel", type: "string", defaultValue: '"Today"' },
    { name: "emptyLabel", type: "string", defaultValue: '"Nothing planned."' },
    { name: "doneLabel", type: "string", defaultValue: '"This week is done."' },
  ],
  examples: {
    Search: {
      description:
        "`isDimmed` fades every row that doesn't match, so a search keeps the shape of the week.",
      component: Search,
    },
    WeekDone: {
      description: "A week that has passed folds all its days away and says so.",
      component: WeekDone,
    },
  },
});
