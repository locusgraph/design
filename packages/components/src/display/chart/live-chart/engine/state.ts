import type { CrosshairPaint } from "../draw/crosshair";
import type {
  LiveCandle,
  LiveChartMode,
  LiveHover,
  LiveMomentum,
  LivePoint,
  LiveReferenceLine,
} from "../live-chart-types";
import type { ValueRange } from "../math/scale";

type LiveTrack = {
  id: string;
  label: string;
  color: string;
  data: LivePoint[];
  value: number;
  hidden: boolean;
};

type EngineConfig = {
  tracks: LiveTrack[];
  multi: boolean;
  mode: LiveChartMode;
  candles: LiveCandle[];
  liveCandle: LiveCandle | undefined;
  candleWidth: number;
  windowSeconds: number;
  grid: boolean;
  fill: boolean;
  scrub: boolean;
  pulse: boolean;
  tag: boolean;
  momentum: boolean | LiveMomentum;
  exaggerate: boolean;
  loading: boolean;
  paused: boolean;
  now: number | undefined;
  referenceLine: LiveReferenceLine | undefined;
  formatValue: (value: number) => string;
  formatTime: (time: number) => string;
  onHover: ((point: LiveHover | null) => void) | undefined;
};

type TrackMotion = { value: number; alpha: number; frozen: LivePoint[] | null };

type WindowMotion = { shown: number; from: number; to: number; startedAt: number };

type HoverMotion = {
  x: number | null;
  amount: number;
  reported: LiveHover | null;
  paint: CrosshairPaint | null;
};

type EngineState = {
  width: number;
  height: number;
  calm: boolean;
  tracks: Map<string, TrackMotion>;
  range: ValueRange | null;
  window: WindowMotion;
  hover: HoverMotion;
  pause: {
    progress: number;
    debt: number;
    lastClock: number | null;
    frozenCandles: LiveCandle[] | null;
  };
  reveal: number;
  loading: number;
  lineShare: number;
  liveCandle: LiveCandle | null;
  gridStep: number;
  gridLabels: Map<number, number>;
  timeLabels: Map<number, number>;
  lastNow: number;
};

function createEngineState(config: EngineConfig): EngineState {
  return {
    width: 0,
    height: 0,
    calm: false,
    tracks: new Map(),
    range: null,
    window: {
      shown: config.windowSeconds,
      from: config.windowSeconds,
      to: config.windowSeconds,
      startedAt: 0,
    },
    hover: { x: null, amount: 0, reported: null, paint: null },
    pause: { progress: 0, debt: 0, lastClock: null, frozenCandles: null },
    reveal: 0,
    loading: config.loading ? 1 : 0,
    lineShare: config.mode === "line" ? 1 : 0,
    liveCandle: null,
    gridStep: 0,
    gridLabels: new Map(),
    timeLabels: new Map(),
    lastNow: 0,
  };
}

const chartPadding = { top: 16, right: 60, bottom: 26, left: 0 };

type ChartLayout = {
  width: number;
  height: number;
  top: number;
  right: number;
  bottom: number;
  left: number;
  chartWidth: number;
  chartHeight: number;
  from: number;
  to: number;
  min: number;
  max: number;
  toX: (time: number) => number;
  toY: (value: number) => number;
};

function createLayout(
  width: number,
  height: number,
  span: { from: number; to: number },
  range: ValueRange
): ChartLayout {
  const { top, right, bottom, left } = chartPadding;
  const chartWidth = Math.max(1, width - left - right);
  const chartHeight = Math.max(1, height - top - bottom);
  const spread = range.max - range.min || 0.001;
  return {
    width,
    height,
    top,
    right: width - right,
    bottom: height - bottom,
    left,
    chartWidth,
    chartHeight,
    from: span.from,
    to: span.to,
    min: range.min,
    max: range.max,
    toX: (time) => left + ((time - span.from) / (span.to - span.from)) * chartWidth,
    toY: (value) => top + (1 - (value - range.min) / spread) * chartHeight,
  };
}

export type { ChartLayout, EngineConfig, EngineState, LiveTrack, TrackMotion };
export { chartPadding, createEngineState, createLayout };
