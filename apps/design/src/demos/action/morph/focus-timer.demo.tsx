import { FocusTimer } from "@locusgraph/components";
import { defineDemo, select, text } from "../../../registry/define-demo";
import { Lengths, ShortSprint } from "./focus-timer/focus-examples";

const durations = ["25", "1", "5", "50"] as const;

export default defineDemo({
  title: "Focus Timer",
  isNew: true,
  description:
    "A focus session in one pill. Start opens it into a ring, the time and pause. Minutes roll down as they change; the seconds tick in place, so the number you read never moves. Pause greys the time and grows Resume with an end key beside it. Ending shows how long you focused, then it folds back.",
  controls: { minutes: select(durations), label: text("Start focus") },
  playground: ({ minutes, label }) => (
    <FocusTimer key={minutes} duration={Number(minutes) * 60} label={label} />
  ),
  code: ({ minutes, label }) =>
    `<FocusTimer${minutes === "25" ? "" : ` duration={${Number(minutes) * 60}}`}${label === "Start focus" ? "" : ` label="${label}"`} onEnd={(seconds) => save(seconds)} />`,
  props: [
    { name: "duration", type: "number (seconds)", defaultValue: "1500" },
    { name: "label", type: "string", defaultValue: '"Start focus"' },
    { name: "onEnd", type: "(secondsSpent: number) => void" },
  ],
  examples: {
    ShortSprint: {
      description:
        "Twenty seconds, so you can watch it run out: the ring closes, the summary shows, and onEnd gets the time spent.",
      component: ShortSprint,
      code: `<FocusTimer duration={20} label="Start sprint" onEnd={(spent) => log(spent)} />`,
    },
    Lengths: {
      description: "Any length and label: a short break, a long block.",
      component: Lengths,
      code: `<FocusTimer duration={5 * 60} label="Break" />\n<FocusTimer duration={50 * 60} label="Deep work" />`,
    },
  },
});
