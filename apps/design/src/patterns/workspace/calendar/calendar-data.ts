import { type ScheduleEvent, weekDates } from "@locusgraph/components";

type CalendarEventDetails = ScheduleEvent & {
  attendees?: string[];
  guests?: string[];
  note?: string;
  calendarName?: string;
};

const sampleNow = new Date("2026-12-03T13:10:00");

const sampleWeekStart = "2026-11-30";

const sampleWeek = weekDates(sampleWeekStart, 7);

const team = ["Pema", "Karma", "Tashi", "Dechen", "Kinley", "Ugyen"];

function standup(date: string): CalendarEventDetails {
  return {
    id: `standup-${date}`,
    title: "Daily standup",
    date,
    start: 570,
    end: 585,
    where: "Google Meet",
    attendees: team,
  };
}

const sampleEvents: CalendarEventDetails[] = [
  ...sampleWeek.slice(0, 5).map(standup),
  {
    id: "planning",
    title: "Weekly planning",
    date: "2026-11-30",
    start: 600,
    end: 660,
    where: "Studio table",
    attendees: ["Karma", "Pema", "Tashi", "Dechen"],
  },
  {
    id: "hosting",
    title: "Hosting move: go/no-go",
    date: "2026-12-01",
    start: 690,
    end: 720,
    where: "Google Meet",
    attendees: ["Tashi", "Kinley"],
  },
  {
    id: "case-study",
    title: "Case study interviews",
    date: "2026-12-01",
    start: 780,
    end: 870,
    kind: "external",
    where: "Google Meet",
    attendees: ["Dechen", "Karma"],
  },
  {
    id: "nav",
    title: "Navigation pairing",
    date: "2026-12-02",
    start: 660,
    end: 750,
    where: "Studio table",
    attendees: ["Pema", "Tashi"],
  },
  {
    id: "focus-wed",
    title: "Focus: pitch deck",
    date: "2026-12-02",
    start: 840,
    end: 960,
    kind: "focus",
    placed: true,
    flexible: true,
    note: "Placed around your meetings. It moves if a meeting lands here.",
  },
  {
    id: "dry-run",
    title: "Council pitch dry run",
    date: "2026-12-03",
    start: 660,
    end: 720,
    where: "Studio table",
    attendees: ["Karma", "Dechen", "Pema"],
  },
  {
    id: "lunch",
    title: "Lunch",
    date: "2026-12-03",
    start: 735,
    end: 780,
    kind: "habit",
  },
  {
    id: "hero",
    title: "Hero illustration review",
    date: "2026-12-03",
    start: 810,
    end: 840,
    where: "Google Meet",
    attendees: ["Karma", "Pema"],
    warning: "Runs straight into the next meeting",
  },
  {
    id: "craft",
    title: "Craft Co check-in",
    date: "2026-12-03",
    start: 840,
    end: 870,
    kind: "external",
    where: "Google Meet",
    attendees: ["Karma", "Kinley"],
    guests: ["sonam@craftco.bt"],
  },
  {
    id: "venue",
    title: "Venue call: Trongsa hall",
    date: "2026-12-03",
    start: 900,
    end: 960,
    kind: "external",
    where: "Phone",
  },
  {
    id: "type-crit",
    title: "Dzongkha type crit",
    date: "2026-12-03",
    start: 990,
    end: 1035,
    where: "Studio table",
    attendees: ["Pema", "Tashi"],
  },
  {
    id: "interviews",
    title: "Field survey interviews",
    date: "2026-12-04",
    start: 600,
    end: 690,
    kind: "external",
    where: "Bumthang",
  },
  {
    id: "booking",
    title: "Intro call with Paro Hotels",
    date: "2026-12-04",
    start: 840,
    end: 870,
    kind: "booking",
    where: "Google Meet",
    note: "Booked through your scheduling link.",
  },
  {
    id: "wrap-up",
    title: "Friday wrap-up",
    date: "2026-12-04",
    start: 960,
    end: 1005,
    where: "Studio table",
    attendees: team,
  },
  {
    id: "yoga",
    title: "Yoga",
    date: "2026-12-05",
    start: 540,
    end: 600,
    color: "var(--locus-good)",
    calendarName: "Personal",
  },
];

export { type CalendarEventDetails, sampleEvents, sampleNow, sampleWeek, sampleWeekStart };
