import type * as React from "react";

type LivePoint = { time: number; value: number };

type LiveCandle = { time: number; open: number; high: number; low: number; close: number };

type LiveSeries = {
  id: string;
  label: string;
  color?: string;
  data: LivePoint[];
  value: number;
};

type LiveMomentum = "up" | "down" | "flat";

type LiveHover = { time: number; value: number; x: number; y: number };

type LiveWindow = { label: string; seconds: number };

type LiveReferenceLine = { value: number; label?: string };

type LiveChartMode = "line" | "candle";

type LiveChartProps = Omit<React.ComponentProps<"div">, "children" | "color"> & {
  data?: LivePoint[];
  value?: number;
  series?: LiveSeries[];
  hiddenSeries?: string[];
  mode?: LiveChartMode;
  candles?: LiveCandle[];
  liveCandle?: LiveCandle;
  candleWidth?: number;
  window?: number;
  color?: string;
  grid?: boolean;
  fill?: boolean;
  scrub?: boolean;
  pulse?: boolean;
  tag?: boolean;
  momentum?: boolean | LiveMomentum;
  exaggerate?: boolean;
  loading?: boolean;
  paused?: boolean;
  now?: number;
  emptyText?: React.ReactNode;
  referenceLine?: LiveReferenceLine;
  formatValue?: (value: number) => string;
  formatTime?: (time: number) => string;
  onHover?: (point: LiveHover | null) => void;
};

export type {
  LiveCandle,
  LiveChartMode,
  LiveChartProps,
  LiveHover,
  LiveMomentum,
  LivePoint,
  LiveReferenceLine,
  LiveSeries,
  LiveWindow,
};
