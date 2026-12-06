type ScheduleEventKind = "meeting" | "external" | "focus" | "habit" | "booking" | "task";

type ScheduleEvent = {
  id: string;
  title: string;
  date: string;
  start: number;
  end: number;
  kind?: ScheduleEventKind;
  where?: string;
  color?: string;
  flexible?: boolean;
  placed?: boolean;
  warning?: string;
};

type ScheduleSlot = { date: string; start: number };

const scheduleKindHue: Record<ScheduleEventKind, string> = {
  meeting: "var(--locus-interactive)",
  external: "var(--locus-muted-foreground)",
  focus: "var(--locus-memory)",
  habit: "var(--locus-foreground)",
  booking: "var(--locus-good)",
  task: "var(--locus-good)",
};

function scheduleEventHue(event: ScheduleEvent) {
  return event.color ?? scheduleKindHue[event.kind ?? "meeting"];
}

function sortByStart(events: ScheduleEvent[]) {
  return [...events].sort((a, b) => a.start - b.start || a.end - b.end);
}

function eventsOnDate(events: ScheduleEvent[], date: string) {
  return sortByStart(events.filter((event) => event.date === date));
}

export {
  eventsOnDate,
  type ScheduleEvent,
  type ScheduleEventKind,
  type ScheduleSlot,
  scheduleEventHue,
  scheduleKindHue,
  sortByStart,
};
