"use client";

import type * as React from "react";
import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "../../../action/toggle-group";
import { cn } from "../../../cn";
import type { LiveSeries, LiveWindow } from "./live-chart-types";

type LiveChartWindowsProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange" | "dir"
> & {
  windows: LiveWindow[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (seconds: number) => void;
};

function LiveChartWindows({
  windows,
  value,
  defaultValue,
  onValueChange,
  className,
  ...props
}: LiveChartWindowsProps) {
  const [ownValue, setOwnValue] = useState(defaultValue ?? windows[0]?.seconds ?? 30);
  const selected = value ?? ownValue;
  return (
    <ToggleGroup
      type="single"
      size="sm"
      aria-label="Time window"
      data-slot="live-chart-windows"
      value={String(selected)}
      onValueChange={(next) => {
        if (!next) return;
        setOwnValue(Number(next));
        onValueChange?.(Number(next));
      }}
      className={className}
      {...props}
    >
      {windows.map((option) => (
        <ToggleGroupItem
          key={option.seconds}
          value={String(option.seconds)}
          className="px-2.5 text-xs tabular-nums"
        >
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

type LiveChartSeriesToggleProps = Omit<React.ComponentProps<"div">, "defaultValue" | "hidden"> & {
  series: Pick<LiveSeries, "id" | "label" | "color">[];
  hidden?: string[];
  defaultHidden?: string[];
  onHiddenChange?: (hidden: string[]) => void;
  formatLabel?: (entry: Pick<LiveSeries, "id" | "label">) => React.ReactNode;
};

const seriesColors = [
  "var(--locus-chart-1)",
  "var(--locus-chart-2)",
  "var(--locus-chart-3)",
  "var(--locus-chart-4)",
  "var(--locus-chart-5)",
];

function LiveChartSeriesToggle({
  series,
  hidden,
  defaultHidden,
  onHiddenChange,
  formatLabel,
  className,
  ...props
}: LiveChartSeriesToggleProps) {
  const [ownHidden, setOwnHidden] = useState<string[]>(defaultHidden ?? []);
  const shownHidden = hidden ?? ownHidden;
  const toggle = (id: string) => {
    const showing = shownHidden.includes(id);
    const next = showing ? shownHidden.filter((entry) => entry !== id) : [...shownHidden, id];
    if (next.length >= series.length) return;
    setOwnHidden(next);
    onHiddenChange?.(next);
  };
  return (
    <div
      role="group"
      aria-label="Series"
      data-slot="live-chart-series-toggle"
      className={cn("flex flex-wrap items-center gap-x-4 gap-y-1", className)}
      {...props}
    >
      {series.map((entry, index) => {
        const off = shownHidden.includes(entry.id);
        const color = entry.color ?? seriesColors[index % seriesColors.length];
        return (
          <button
            key={entry.id}
            type="button"
            aria-pressed={!off}
            data-state={off ? "off" : "on"}
            onClick={() => toggle(entry.id)}
            className="locus-focus-ring group/series inline-flex min-h-7 min-w-0 items-center gap-1.5 text-xs text-muted-foreground transition-[color,scale] duration-150 ease-locus-out active:not-disabled:scale-[0.97] data-[state=off]:text-faint motion-reduce:active:scale-100 [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground"
          >
            <span
              aria-hidden
              style={{ "--series-color": color } as React.CSSProperties}
              className="size-2 shrink-0 rounded-pill bg-(--series-color) ring-1 ring-(--series-color) ring-inset transition-[background-color] duration-150 group-data-[state=off]/series:bg-transparent"
            />
            <span className="truncate">{formatLabel ? formatLabel(entry) : entry.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export { LiveChartSeriesToggle, LiveChartWindows };
