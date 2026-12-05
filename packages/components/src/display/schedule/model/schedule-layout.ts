import type { ScheduleEvent } from "./schedule-event";
import { isWeekend } from "./schedule-time";

type PlacedEvent = { event: ScheduleEvent; column: number; columns: number };

type DayWindow = { dayStart: number; dayEnd: number; workStart: number; workEnd: number };

function placeOverlappingEvents(events: ScheduleEvent[]): PlacedEvent[] {
  const sorted = [...events].sort((a, b) => a.start - b.start || b.end - a.end);
  const placed: PlacedEvent[] = [];
  let cluster: { event: ScheduleEvent; column: number }[] = [];
  let clusterEnd = -1;
  const closeCluster = () => {
    const columns = Math.max(1, ...cluster.map((entry) => entry.column + 1));
    for (const entry of cluster) placed.push({ ...entry, columns });
    cluster = [];
  };
  for (const event of sorted) {
    if (event.start >= clusterEnd) {
      closeCluster();
      clusterEnd = -1;
    }
    const taken = new Set(
      cluster.filter((entry) => entry.event.end > event.start).map((entry) => entry.column)
    );
    let column = 0;
    while (taken.has(column)) column++;
    cluster.push({ event, column });
    clusterEnd = Math.max(clusterEnd, event.end);
  }
  closeCluster();
  return placed;
}

function offHoursFor(date: string, window: DayWindow): [number, number][] {
  if (isWeekend(date)) return [[window.dayStart, window.dayEnd]];
  const ranges: [number, number][] = [
    [window.dayStart, window.workStart],
    [window.workEnd, window.dayEnd],
  ];
  return ranges.filter(([from, to]) => to > from);
}

function hourMarks(dayStart: number, dayEnd: number) {
  const first = Math.ceil(dayStart / 60) * 60;
  return Array.from(
    { length: Math.max(0, Math.floor((dayEnd - first) / 60)) },
    (_, index) => first + index * 60
  );
}

function slotAt(offsetY: number, hourHeight: number, window: DayWindow) {
  const halfHours = Math.floor((offsetY / hourHeight) * 2);
  const minutes = window.dayStart + halfHours * 30;
  return Math.max(window.dayStart, Math.min(window.dayEnd - 30, minutes));
}

export { type DayWindow, hourMarks, offHoursFor, type PlacedEvent, placeOverlappingEvents, slotAt };
