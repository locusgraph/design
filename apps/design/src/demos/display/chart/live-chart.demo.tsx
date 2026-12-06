import { LiveChart } from "@locusgraph/components";
import { defineDemo, select, toggle } from "../../../registry/define-demo";
import { extractExampleSource } from "../../../registry/example-source";
import { ConnectAndPause, ModelThroughput, RunCost, RunLatency } from "./live-chart/live-examples";
import examplesFile from "./live-chart/live-examples.tsx?raw";
import { toCandles, useLiveFeed } from "./live-chart/live-feed";
import { costFeed, usd } from "./live-chart/live-presets";

const examplesSource = examplesFile.replaceAll("export function ", "function ");

const modes = ["line", "candle"] as const;
const states = ["live", "paused", "loading", "empty"] as const;

type PlaygroundProps = {
  mode: (typeof modes)[number];
  state: (typeof states)[number];
  grid: boolean;
  fill: boolean;
  tag: boolean;
  scrub: boolean;
};

function Playground({ mode, state, grid, fill, tag, scrub }: PlaygroundProps) {
  const { data, value } = useLiveFeed(costFeed);
  const { candles, live } = toCandles(data, 5);
  const empty = state === "empty";
  return (
    <div className="w-full max-w-xl">
      <LiveChart
        aria-label="Cost per run, live"
        mode={mode}
        data={empty ? [] : data}
        value={value}
        candles={empty ? [] : candles}
        liveCandle={empty ? undefined : live}
        candleWidth={5}
        window={mode === "candle" ? 120 : 30}
        loading={state === "loading"}
        paused={state === "paused"}
        grid={grid}
        fill={fill}
        tag={tag}
        scrub={scrub}
        exaggerate
        formatValue={usd}
      />
    </div>
  );
}

function optional(name: string, on: boolean, fallback: boolean) {
  return on === fallback ? "" : `\n  ${name}={${on}}`;
}

export default defineDemo({
  title: "Live Chart",
  isNew: true,
  description:
    "A canvas chart for numbers that arrive while you watch: latency, spend, throughput. The line glides to each new value, the axis eases to fit, and the newest point carries a tag with its value and which way it is heading. Point at it to read any moment. It also draws several series and candles, and has loading, empty and paused states. Rebuilt in Locus tokens from Benji Taylor's Liveline.",
  controls: {
    mode: select(modes),
    state: select(states),
    grid: toggle(true),
    fill: toggle(true),
    tag: toggle(true),
    scrub: toggle(true),
  },
  playground: (values) => <Playground {...values} />,
  code: ({ mode, state, grid, fill, tag, scrub }) =>
    `<LiveChart\n  aria-label="Cost per run, live"${mode === "candle" ? '\n  mode="candle"\n  candles={candles}\n  liveCandle={liveCandle}\n  candleWidth={5}' : ""}\n  data={points}\n  value={latest}${state === "loading" ? "\n  loading" : ""}${state === "paused" ? "\n  paused" : ""}${optional("grid", grid, true)}${optional("fill", fill, true)}${optional("tag", tag, true)}${optional("scrub", scrub, true)}\n  formatValue={(value) => \`$\${value.toFixed(3)}\`}\n/>`,
  props: [
    { name: "data", type: "{ time: number; value: number }[]" },
    { name: "value", type: "number", defaultValue: "last point" },
    { name: "series", type: "{ id, label, color?, data, value }[]" },
    { name: "hiddenSeries", type: "string[]" },
    { name: "mode", type: "line | candle", defaultValue: "line" },
    { name: "candles", type: "{ time, open, high, low, close }[]" },
    { name: "liveCandle", type: "{ time, open, high, low, close }" },
    { name: "candleWidth", type: "number", defaultValue: "60" },
    { name: "window", type: "number", defaultValue: "30" },
    { name: "color", type: "string", defaultValue: "var(--locus-chart-1)" },
    { name: "grid", type: "boolean", defaultValue: "true" },
    { name: "fill", type: "boolean", defaultValue: "true" },
    { name: "tag", type: "boolean", defaultValue: "true" },
    { name: "scrub", type: "boolean", defaultValue: "true" },
    { name: "pulse", type: "boolean", defaultValue: "true" },
    { name: "momentum", type: "boolean | up | down | flat", defaultValue: "true" },
    { name: "exaggerate", type: "boolean", defaultValue: "false" },
    { name: "loading", type: "boolean", defaultValue: "false" },
    { name: "paused", type: "boolean", defaultValue: "false" },
    { name: "now", type: "number" },
    { name: "emptyText", type: "ReactNode" },
    { name: "referenceLine", type: "{ value: number; label?: string }" },
    { name: "formatValue", type: "(value: number) => string" },
    { name: "formatTime", type: "(time: number) => string", defaultValue: "HH:MM:SS" },
    { name: "onHover", type: "(point: LiveHover | null) => void" },
    { name: "LiveChartWindows.windows", type: "{ label: string; seconds: number }[]" },
    { name: "LiveChartSeriesToggle.hidden", type: "string[]" },
  ],
  examples: {
    RunLatency: {
      description:
        "One line with window buttons and a target line. The axis eases when the window changes.",
      component: RunLatency,
      code: extractExampleSource(examplesSource, "RunLatency"),
    },
    RunCost: {
      description: "Five-second candles, with a switch to the line.",
      component: RunCost,
      code: extractExampleSource(examplesSource, "RunCost"),
    },
    ModelThroughput: {
      description: "Several series on one axis. Turning a series off fades it and refits the axis.",
      component: ModelThroughput,
      code: extractExampleSource(examplesSource, "ModelThroughput"),
    },
    ConnectAndPause: {
      description:
        "A breathing line while it connects that settles into the data, and a pause that eases to a stop and catches up when resumed.",
      component: ConnectAndPause,
      code: extractExampleSource(examplesSource, "ConnectAndPause"),
    },
  },
  composition: {
    name: "ChartCard",
    children: [
      { name: "ChartHeader", children: [{ name: "LiveChartWindows" }] },
      { name: "LiveChart" },
    ],
  },
});
