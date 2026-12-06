import {
  ChartCard,
  ChartContainer,
  ChartHeader,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@locusgraph/components";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { defineDemo, select, toggle } from "../../../registry/define-demo";
import { extractExampleSource } from "../../../registry/example-source";
import {
  changeOf,
  compact,
  lastMonths,
  type Range,
  totalOf,
  usageConfig,
  usageRows,
} from "./recharts/chart-data";
import { RangeSwitch, RevenueLine, StackedArea, UsageBars } from "./recharts/chart-examples";
import examplesFile from "./recharts/chart-examples.tsx?raw";

const examplesSource = examplesFile.replaceAll("export function ", "function ");

const indicators = ["dot", "line", "dashed"] as const;

type PlaygroundChartProps = {
  indicator: (typeof indicators)[number];
  legend: boolean;
  grid: boolean;
  header: boolean;
};

function PlaygroundChart({ indicator, legend, grid, header }: PlaygroundChartProps) {
  const [range, setRange] = useState<Range>("6M");
  const rows = lastMonths(usageRows, range);
  return (
    <ChartCard className="max-w-xl">
      {header && (
        <ChartHeader
          title="Agent runs"
          value={compact.format(totalOf(rows, (row) => row.runs))}
          valueKey={range}
          change={changeOf(rows, (row) => row.runs)}
          changeLabel={`over ${range}`}
          action={<RangeSwitch value={range} onChange={setRange} />}
        />
      )}
      <ChartContainer config={usageConfig}>
        <BarChart accessibilityLayer data={rows} barGap={2} barCategoryGap="28%">
          {grid && <CartesianGrid vertical={false} />}
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis hide domain={[0, "dataMax"]} />
          <ChartTooltip defaultIndex={4} content={<ChartTooltipContent indicator={indicator} />} />
          {legend && <ChartLegend content={<ChartLegendContent />} />}
          <Bar dataKey="runs" fill="var(--color-runs)" maxBarSize={14} />
          <Bar dataKey="toolCalls" fill="var(--color-toolCalls)" maxBarSize={14} />
        </BarChart>
      </ChartContainer>
    </ChartCard>
  );
}

export default defineDemo({
  title: "Chart",
  isNew: true,
  description:
    "Recharts wrapped with theme colors, a tooltip and a legend, in a compact card with a header that reads the total and the change at a glance. A config object maps each data key to a label and color.",
  controls: {
    indicator: select(indicators),
    header: toggle(true),
    legend: toggle(false),
    grid: toggle(true),
  },
  playground: (values) => <PlaygroundChart {...values} />,
  code: ({ indicator, legend, grid, header }) =>
    `const chartConfig = {\n  runs: { label: "Agent runs", color: "var(--locus-chart-1)" },\n  toolCalls: { label: "Tool calls", color: "var(--locus-chart-2)" },\n} satisfies ChartConfig;\n\n<ChartCard>${header ? `\n  <ChartHeader\n    title="Agent runs"\n    value="${compact.format(totalOf(lastMonths(usageRows, "6M"), (row) => row.runs))}"\n    change={${Math.round(changeOf(lastMonths(usageRows, "6M"), (row) => row.runs))}}\n    changeLabel="over 6M"\n    action={<ToggleGroup type="single" size="sm" value={range} onValueChange={setRange}>…</ToggleGroup>}\n  />` : ""}\n  <ChartContainer config={chartConfig}>\n    <BarChart accessibilityLayer data={usage} barGap={2} barCategoryGap="28%">${grid ? "\n      <CartesianGrid vertical={false} />" : ""}\n      <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />\n      <YAxis hide domain={[0, "dataMax"]} />\n      <ChartTooltip content={<ChartTooltipContent${indicator === "dot" ? "" : ` indicator="${indicator}"`} />} />${legend ? "\n      <ChartLegend content={<ChartLegendContent />} />" : ""}\n      <Bar dataKey="runs" fill="var(--color-runs)" maxBarSize={14} />\n      <Bar dataKey="toolCalls" fill="var(--color-toolCalls)" maxBarSize={14} />\n    </BarChart>\n  </ChartContainer>\n</ChartCard>`,
  props: [
    { name: "ChartContainer.config", type: "ChartConfig" },
    {
      name: "ChartContainer.initialDimension",
      type: "{ width: number; height: number }",
      defaultValue: "{ width: 320, height: 200 }",
    },
    { name: "ChartHeader.title", type: "ReactNode" },
    { name: "ChartHeader.value", type: "ReactNode" },
    { name: "ChartHeader.valueKey", type: "Key" },
    { name: "ChartHeader.change", type: "number" },
    { name: "ChartHeader.changeLabel", type: "ReactNode" },
    { name: "ChartHeader.action", type: "ReactNode" },
    { name: "ChartTooltipContent.indicator", type: indicators.join(" | "), defaultValue: "dot" },
    { name: "ChartTooltipContent.hideLabel", type: "boolean", defaultValue: "false" },
    { name: "ChartLegendContent.hideIcon", type: "boolean", defaultValue: "false" },
  ],
  examples: {
    UsageBars: {
      description: "Slim grouped bars with a range switch. Pointing at a bar quiets the rest.",
      component: UsageBars,
      code: extractExampleSource(examplesSource, "UsageBars"),
    },
    RevenueLine: {
      description: "A thin line for revenue, with the total and change in the header.",
      component: RevenueLine,
      code: extractExampleSource(examplesSource, "RevenueLine"),
    },
    StackedArea: {
      description: "Soft stacked areas show how usage adds up each month.",
      component: StackedArea,
      code: extractExampleSource(examplesSource, "StackedArea"),
    },
  },
  composition: {
    name: "ChartCard",
    children: [
      { name: "ChartHeader" },
      {
        name: "ChartContainer",
        children: [
          {
            name: "BarChart",
            children: [
              { name: "ChartTooltip", children: [{ name: "ChartTooltipContent" }] },
              { name: "ChartLegend", children: [{ name: "ChartLegendContent" }] },
            ],
          },
        ],
      },
    ],
  },
});
