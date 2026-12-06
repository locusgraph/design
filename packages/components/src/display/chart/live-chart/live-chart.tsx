"use client";

import { ChartLine as ChartLineIcon } from "@phosphor-icons/react/ssr";
import { useRef } from "react";
import { cn } from "../../../cn";
import type { EngineConfig, LiveTrack } from "./engine/state";
import { useLiveEngine } from "./engine/use-live-engine";
import type { LiveChartProps, LivePoint, LiveSeries } from "./live-chart-types";

const seriesColors = [
  "var(--locus-chart-1)",
  "var(--locus-chart-2)",
  "var(--locus-chart-3)",
  "var(--locus-chart-4)",
  "var(--locus-chart-5)",
];

const noPoints: LivePoint[] = [];

function formatValueDefault(value: number) {
  return value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatTimeDefault(time: number) {
  return new Date(time * 1000).toLocaleTimeString("en-GB", { hour12: false });
}

function toTracks(
  series: LiveSeries[] | undefined,
  hidden: string[] | undefined,
  single: { data: LivePoint[]; value: number; color: string }
): LiveTrack[] {
  if (!series || series.length === 0) {
    return [{ id: "value", label: "Value", hidden: false, ...single }];
  }
  return series.map((entry, index) => ({
    id: entry.id,
    label: entry.label,
    color: entry.color ?? seriesColors[index % seriesColors.length] ?? "currentColor",
    data: entry.data,
    value: entry.value,
    hidden: hidden?.includes(entry.id) ?? false,
  }));
}

function LiveChart({
  data = noPoints,
  value,
  series,
  hiddenSeries,
  mode = "line",
  candles,
  liveCandle,
  candleWidth = 60,
  window: windowSeconds = 30,
  color = "var(--locus-chart-1)",
  grid = true,
  fill = true,
  scrub = true,
  pulse = true,
  tag = true,
  momentum = true,
  exaggerate = false,
  loading = false,
  paused = false,
  now,
  emptyText = "No data yet. Points appear here as they arrive.",
  referenceLine,
  formatValue = formatValueDefault,
  formatTime = formatTimeDefault,
  onHover,
  className,
  ...props
}: LiveChartProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const multi = (series?.length ?? 0) > 0;
  const config: EngineConfig = {
    tracks: toTracks(series, hiddenSeries, {
      data,
      value: value ?? data.at(-1)?.value ?? 0,
      color,
    }),
    multi,
    mode,
    candles: candles ?? [],
    liveCandle,
    candleWidth,
    windowSeconds,
    grid,
    fill,
    scrub,
    pulse,
    tag,
    momentum,
    exaggerate,
    loading,
    paused,
    now,
    referenceLine,
    formatValue,
    formatTime,
    onHover,
  };
  const { empty } = useLiveEngine(hostRef, canvasRef, config);
  const state = loading ? "loading" : empty ? "empty" : paused ? "paused" : "live";

  return (
    <div
      ref={hostRef}
      role="figure"
      data-slot="live-chart"
      data-state={state}
      data-mode={mode}
      className={cn(
        "relative h-56 w-full min-w-0 touch-pan-y select-none [-webkit-tap-highlight-color:transparent]",
        scrub && "cursor-crosshair",
        className
      )}
      {...props}
    >
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
      <div
        aria-hidden={!empty}
        className={cn(
          "pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 pr-16 text-center text-xs text-muted-foreground transition-opacity duration-200 ease-locus-out",
          empty ? "opacity-100" : "opacity-0"
        )}
      >
        <ChartLineIcon weight="bold" aria-hidden className="size-4 text-faint" />
        <span className="max-w-56 text-balance">{emptyText}</span>
      </div>
      <span role="status" className="sr-only">
        {loading ? "Loading" : empty ? emptyText : null}
      </span>
    </div>
  );
}

export { LiveChart };
