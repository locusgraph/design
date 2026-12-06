import {
  ChartCard,
  ChartContainer,
  ChartHeader,
  ChartTooltip,
  ChartTooltipContent,
  ToggleGroup,
  ToggleGroupItem,
} from "@locusgraph/components";
import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  changeOf,
  compact,
  lastMonths,
  money,
  type Range,
  ranges,
  revenueConfig,
  revenueRows,
  totalOf,
  usageConfig,
  usageRows,
} from "./chart-data";

export function RangeSwitch({
  value,
  onChange,
}: {
  value: Range;
  onChange: (next: Range) => void;
}) {
  return (
    <ToggleGroup
      type="single"
      size="sm"
      value={value}
      onValueChange={(next) => next && onChange(next as Range)}
      aria-label="Range"
    >
      {ranges.map((range) => (
        <ToggleGroupItem key={range} value={range} className="px-2.5 text-xs">
          {range}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export function UsageBars() {
  const [range, setRange] = useState<Range>("6M");
  const rows = lastMonths(usageRows, range);
  return (
    <ChartCard className="max-w-lg">
      <ChartHeader
        title="Agent runs"
        value={compact.format(totalOf(rows, (row) => row.runs))}
        valueKey={range}
        change={changeOf(rows, (row) => row.runs)}
        changeLabel={`over ${range}`}
        action={<RangeSwitch value={range} onChange={setRange} />}
      />
      <ChartContainer config={usageConfig}>
        <BarChart accessibilityLayer data={rows} barGap={2} barCategoryGap="28%">
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis hide domain={[0, "dataMax"]} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="runs" fill="var(--color-runs)" maxBarSize={14} />
          <Bar dataKey="toolCalls" fill="var(--color-toolCalls)" maxBarSize={14} />
        </BarChart>
      </ChartContainer>
    </ChartCard>
  );
}

export function RevenueLine() {
  const [range, setRange] = useState<Range>("12M");
  const rows = lastMonths(revenueRows, range);
  return (
    <ChartCard className="max-w-lg">
      <ChartHeader
        title="Revenue"
        value={money.format(totalOf(rows, (row) => row.amount))}
        valueKey={range}
        change={changeOf(rows, (row) => row.amount)}
        changeLabel={`over ${range}`}
        action={<RangeSwitch value={range} onChange={setRange} />}
      />
      <ChartContainer config={revenueConfig}>
        <LineChart accessibilityLayer data={rows} margin={{ left: 8, right: 8, top: 4 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis hide domain={[0, "dataMax"]} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
          <Line
            dataKey="amount"
            type="monotone"
            stroke="var(--color-amount)"
            strokeWidth={1.75}
            dot={false}
            activeDot={{ r: 3.5 }}
          />
        </LineChart>
      </ChartContainer>
    </ChartCard>
  );
}

export function StackedArea() {
  const rows = lastMonths(usageRows, "6M");
  return (
    <ChartCard className="max-w-lg">
      <ChartHeader
        title="Usage this half"
        value={compact.format(totalOf(rows, (row) => row.runs + row.toolCalls))}
        change={changeOf(rows, (row) => row.runs + row.toolCalls)}
        changeLabel="since January"
      />
      <ChartContainer config={usageConfig}>
        <AreaChart accessibilityLayer data={rows} margin={{ left: 8, right: 8, top: 4 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis hide domain={[0, "dataMax"]} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
          <Area
            dataKey="toolCalls"
            type="monotone"
            fill="var(--color-toolCalls)"
            fillOpacity={0.14}
            stroke="var(--color-toolCalls)"
            strokeWidth={1.5}
            stackId="usage"
          />
          <Area
            dataKey="runs"
            type="monotone"
            fill="var(--color-runs)"
            fillOpacity={0.14}
            stroke="var(--color-runs)"
            strokeWidth={1.5}
            stackId="usage"
          />
        </AreaChart>
      </ChartContainer>
    </ChartCard>
  );
}
