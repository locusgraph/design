import { WindowLight } from "@locusgraph/components";
import { defineDemo, select, toggle } from "../../registry/define-demo";

const moments = {
  Now: null,
  "Dawn 06:30": [6, 30],
  "Morning 09:00": [9, 0],
  "Midday 12:45": [12, 45],
  "Golden hour 18:15": [18, 15],
  "Dusk 19:30": [19, 30],
  "Night 23:10": [23, 10],
} as const;

const momentNames = Object.keys(moments) as (keyof typeof moments)[];

function at(moment: keyof typeof moments) {
  const parts = moments[moment];
  return parts ? new Date(2026, 11, 4, parts[0], parts[1]) : undefined;
}

function Phases() {
  return (
    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
      {momentNames.slice(1).map((moment) => (
        <WindowLight
          key={moment}
          time={at(moment)}
          className="h-40"
          clockClassName="bottom-3 left-3"
        />
      ))}
    </div>
  );
}

function Hero() {
  return (
    <WindowLight className="flex h-[26rem] w-full flex-col justify-center px-10">
      <p className="font-heading text-sm font-medium opacity-60">Quiet hours</p>
      <h2 className="mt-2 max-w-sm font-heading text-4xl font-medium">
        Work that follows the light.
      </h2>
      <p className="mt-3 max-w-sm text-sm opacity-70">
        The wall changes with your local time. Hold the clock to play the day.
      </p>
    </WindowLight>
  );
}

export default defineDemo({
  title: "Window Light",
  isNew: true,
  description:
    "A wall in the shade of window blinds and a tree, set by the viewer's local time. The light warms and cools through dawn, morning, midday, golden hour, dusk and night; the shadows sweep across the wall as the sun crosses, and the blinds tilt open as it gets low, so the slats thin out. Leaves sway and fall, clouds dim the sun, and at night cars sweep their headlights through the blinds. Hold the clock to play the day as a time-lapse; let go and it runs on to now.",
  controls: { moment: select(momentNames), clock: toggle(true) },
  previewHeight: "tall",
  playground: ({ moment, clock }) => (
    <WindowLight key={moment} time={at(moment)} clock={clock} className="h-[26rem] w-full" />
  ),
  code: ({ moment, clock }) => {
    const parts = moments[moment];
    const time = parts ? `\n  time={new Date(2026, 11, 4, ${parts[0]}, ${parts[1]})}` : "";
    return `<WindowLight${time}${clock ? "" : "\n  clock={false}"}\n  className="h-[26rem]"\n>\n  {children}\n</WindowLight>`;
  },
  props: [
    { name: "time", type: "Date", defaultValue: "the local time, every 15 s" },
    { name: "sunrise", type: "number (hours)", defaultValue: "6.5" },
    { name: "sunset", type: "number (hours)", defaultValue: "19" },
    { name: "clock", type: "boolean", defaultValue: "true" },
    { name: "clockClassName", type: "string" },
  ],
  examples: {
    Hero: {
      description:
        "Content sits on the wall; text takes the light's ink, dark by day and pale at night.",
      component: Hero,
      code: `<WindowLight className="flex h-[26rem] flex-col justify-center px-10">\n  <h2 className="font-heading text-4xl">Work that follows the light.</h2>\n</WindowLight>`,
    },
    Phases: {
      description: "The same wall at six moments of the day.",
      component: Phases,
      code: `<WindowLight time={new Date(2026, 11, 4, 18, 15)} className="h-40" />`,
    },
  },
});
