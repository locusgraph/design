import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { ScheduleEvent } from "../model/schedule-event";
import { offHoursFor, placeOverlappingEvents, slotAt } from "../model/schedule-layout";
import { formatScheduleDuration, weekDates, weekStartOf } from "../model/schedule-time";
import { WeekAgenda } from "../week-agenda";
import { WeekCalendar } from "../week-calendar";

const now = new Date("2026-12-03T13:00:00");

const events: ScheduleEvent[] = [
  { id: "standup", title: "Daily standup", date: "2026-12-03", start: 570, end: 585 },
  { id: "review", title: "Hero review", date: "2026-12-03", start: 810, end: 840 },
  {
    id: "craft",
    title: "Craft Co check-in",
    date: "2026-12-03",
    start: 820,
    end: 870,
    kind: "external",
  },
  {
    id: "focus",
    title: "Focus: case study",
    date: "2026-12-04",
    start: 600,
    end: 720,
    kind: "focus",
    placed: true,
  },
];

describe("schedule model", () => {
  it("starts the week on Monday", () => {
    expect(weekStartOf("2026-12-03")).toBe("2026-11-30");
    expect(weekDates("2026-11-30", 5).at(-1)).toBe("2026-12-04");
  });

  it("puts overlapping events side by side", () => {
    const placed = placeOverlappingEvents(events.filter((event) => event.date === "2026-12-03"));
    const review = placed.find((entry) => entry.event.id === "review");
    const craft = placed.find((entry) => entry.event.id === "craft");
    expect(review).toMatchObject({ column: 0, columns: 2 });
    expect(craft).toMatchObject({ column: 1, columns: 2 });
    expect(placed.find((entry) => entry.event.id === "standup")?.columns).toBe(1);
  });

  it("hatches a whole weekend and the edges of a weekday", () => {
    const window = { dayStart: 480, dayEnd: 1140, workStart: 540, workEnd: 1050 };
    expect(offHoursFor("2026-12-05", window)).toEqual([[480, 1140]]);
    expect(offHoursFor("2026-12-03", window)).toEqual([
      [480, 540],
      [1050, 1140],
    ]);
  });

  it("snaps a pointer to the half hour inside the day", () => {
    const window = { dayStart: 480, dayEnd: 1140, workStart: 540, workEnd: 1050 };
    expect(slotAt(100, 72, window)).toBe(540);
    expect(slotAt(10_000, 72, window)).toBe(1110);
  });

  it("reads durations the way people say them", () => {
    expect(formatScheduleDuration(45)).toBe("45 min");
    expect(formatScheduleDuration(90)).toBe("1 h 30 min");
    expect(formatScheduleDuration(120)).toBe("2 h");
  });
});

describe("WeekCalendar", () => {
  it("renders a column per day with today marked and a now line", () => {
    const html = renderToStaticMarkup(
      <WeekCalendar dates={weekDates("2026-11-30", 5)} events={events} now={now} locale="en-GB" />
    );
    expect(html).toContain('data-slot="week-calendar"');
    expect(html.match(/data-slot="schedule-day"/g)).toHaveLength(5);
    expect(html).toContain("data-today");
    expect(html).toContain("Now, 13:00");
    expect(html).toContain("Hero review");
  });

  it("labels each event with its time when it can open", () => {
    const html = renderToStaticMarkup(
      <WeekCalendar dates={["2026-12-03"]} events={events} now={now} onSelect={() => {}} />
    );
    expect(html).toContain('aria-label="Hero review, 13:30–14:00"');
  });
});

describe("WeekAgenda", () => {
  it("hides earlier days behind a toggle and draws now between done and next", () => {
    const html = renderToStaticMarkup(
      <WeekAgenda dates={weekDates("2026-11-30", 5)} events={events} now={now} locale="en-GB" />
    );
    expect(html).toContain("3 earlier days this week");
    expect(html).toContain("Today");
    expect(html).toContain('aria-label="Now, 13:00"');
    expect(html).not.toContain("Monday");
  });

  it("says when the week is over", () => {
    const html = renderToStaticMarkup(<WeekAgenda dates={["2026-11-30"]} events={[]} now={now} />);
    expect(html).toContain("This week is done.");
  });
});
