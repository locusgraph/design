import { act } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { installDom, type Mounted, mount, reduceMotion } from "../../../tests/support/dom";
import type { ScheduleEvent, ScheduleSlot } from "../model/schedule-event";
import { toScheduleDate } from "../model/schedule-time";

let WeekCalendar: typeof import("../week-calendar").WeekCalendar;
let WeekAgenda: typeof import("../week-agenda").WeekAgenda;

beforeAll(async () => {
  installDom();
  reduceMotion();
  ({ WeekCalendar } = await import("../week-calendar"));
  ({ WeekAgenda } = await import("../week-agenda"));
});

const review: ScheduleEvent = {
  id: "review",
  title: "Hero review",
  date: "2026-12-03",
  start: 810,
  end: 840,
};
const dates = ["2026-12-03"];
let mounted: Mounted | undefined;

afterEach(async () => {
  await mounted?.unmount();
  mounted = undefined;
});

describe("WeekCalendar on the client", () => {
  it("leaves the clock out of the server render when no now is given", () => {
    const today = [toScheduleDate(new Date())];
    const calendar = renderToStaticMarkup(
      <WeekCalendar dates={today} events={[]} dayStart={0} dayEnd={1440} />
    );
    const agenda = renderToStaticMarkup(<WeekAgenda dates={today} events={[]} />);
    expect(calendar).not.toContain("Now,");
    expect(calendar).not.toMatch(/data-today=""/);
    expect(agenda).not.toMatch(/data-today=""/);
  });

  it("creates nothing when a button in an event's details is clicked", async () => {
    const created: ScheduleSlot[] = [];
    const remove = vi.fn();
    mounted = await mount(
      <WeekCalendar
        dates={dates}
        events={[review]}
        now={new Date("2026-12-03T09:00:00")}
        onCreate={(slot) => created.push(slot)}
        renderDetails={() => (
          <button type="button" onClick={remove}>
            Remove
          </button>
        )}
      />
    );
    const trigger = document.querySelector<HTMLButtonElement>('[aria-label^="Hero review"]');
    await act(async () => trigger?.click());
    const button = Array.from(document.querySelectorAll("button")).find(
      (each) => each.textContent === "Remove"
    );
    await act(async () => button?.click());
    expect(remove).toHaveBeenCalledOnce();
    expect(created).toEqual([]);
  });

  it("lines the hour rules up with the labels when the day starts on the half hour", () => {
    const html = renderToStaticMarkup(
      <WeekCalendar dates={dates} events={[]} dayStart={450} hourHeight={72} />
    );
    expect(html).toMatch(/background-position-y:\s*36px/);
  });
});
