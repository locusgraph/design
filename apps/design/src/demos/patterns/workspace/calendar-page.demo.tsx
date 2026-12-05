import { CalendarPage } from "../../../patterns/workspace/calendar-page";
import source from "../../../patterns/workspace/calendar-page.tsx?raw";
import { defineDemo, select } from "../../../registry/define-demo";
import { PatternRules } from "../pages/pattern-rules";

const rules = [
  "One toolbar: Today, previous and next, the range, then search, view, days and New meeting.",
  "Two views of the same week: `WeekCalendar` as a grid and `WeekAgenda` as a timeline.",
  "Search dims what doesn't match instead of hiding it, so the week keeps its shape.",
  "Picking an event in the timeline opens it in the grid, with its details.",
  "Off-hours and weekends are hatched; a red line marks now on today.",
  "Totals for the week sit under the calendar: time in meetings and focus planned.",
];

function Rules() {
  return <PatternRules rules={rules} />;
}

function Timeline() {
  return (
    <div className="w-[56rem] max-w-full">
      <CalendarPage defaultView="timeline" />
    </div>
  );
}

export default defineDemo({
  title: "Calendar Page",
  isNew: true,
  description:
    "A personal calendar screen: one toolbar, the week as a grid or a timeline, event details in a popover and the week's totals. Copy it for any screen that plans time.",
  controls: { view: select(["grid", "timeline"] as const), days: select(["5", "7"] as const) },
  expectedPreviewHeight: 980,
  playground: ({ view, days }) => (
    <div className="w-[56rem] max-w-full">
      <CalendarPage key={`${view}-${days}`} defaultView={view} defaultDayCount={days} />
    </div>
  ),
  code: () => source,
  props: [
    { name: "events", type: "CalendarEventDetails[]", defaultValue: "sampleEvents" },
    { name: "now", type: "Date", defaultValue: "sampleNow" },
    { name: "locale", type: "string", defaultValue: '"en-GB"' },
    { name: "defaultView", type: "grid | timeline", defaultValue: "grid" },
    { name: "defaultDayCount", type: '"5" | "7"', defaultValue: '"5"' },
    { name: "onCreate", type: "(slot: ScheduleSlot) => void" },
    { name: "onRemove", type: "(event: ScheduleEvent) => void" },
  ],
  examples: {
    Rules: { description: "The rules this pattern follows.", component: Rules },
    Timeline: { description: "The same week as a timeline.", component: Timeline },
  },
});
