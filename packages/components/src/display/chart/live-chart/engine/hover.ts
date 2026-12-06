import type { CrosshairPaint, ReadoutPart } from "../draw/crosshair";
import type { LiveCandle, LiveHover, LivePoint } from "../live-chart-types";
import { approach, candleAt, valueAt } from "../math/series";
import type { LivePalette } from "../palette";
import type { ChartLayout, EngineConfig, EngineState, LiveTrack, TrackMotion } from "./state";

type VisibleTrack = { track: LiveTrack; motion: TrackMotion; visible: LivePoint[] };

type HoverInput = {
  layout: ChartLayout;
  now: number;
  tracks: VisibleTrack[];
  candles: LiveCandle[];
  candleView: boolean;
};

function sameHover(first: LiveHover | null, second: LiveHover | null) {
  if (!first || !second) return first === second;
  return Math.round(first.x) === Math.round(second.x) && first.value === second.value;
}

function hoverTime(state: EngineState, config: EngineConfig, input: HoverInput) {
  const { layout } = input;
  const x = state.hover.x;
  if (!config.scrub || x === null || state.reveal < 0.5) return null;
  if (x < layout.left || x > layout.right) return null;
  const clampedX = Math.min(x, layout.toX(input.now));
  const time =
    layout.from + ((clampedX - layout.left) / layout.chartWidth) * (layout.to - layout.from);
  return { x: clampedX, time };
}

function lineReadout(config: EngineConfig, input: HoverInput, palette: LivePalette, time: number) {
  const shown = input.tracks.filter((entry) => !entry.track.hidden && entry.visible.length > 0);
  const values = shown.map((entry) => ({
    entry,
    value: valueAt(entry.visible, time) ?? entry.motion.value,
  }));
  const marks = values.map(({ entry, value }) => ({
    y: input.layout.toY(value),
    color: palette.resolve(entry.track.color),
  }));
  const timeText = config.formatTime(time);
  if (!config.multi) {
    const value = values[0]?.value ?? 0;
    const parts: ReadoutPart[] = [
      { text: config.formatValue(value), tone: "value" },
      { text: `  ·  ${timeText}`, tone: "label" },
    ];
    return { marks, parts, value };
  }
  const parts: ReadoutPart[] = [{ text: timeText, tone: "label" }];
  for (const { entry, value } of values) {
    parts.push({ text: "   ", tone: "label" });
    parts.push({
      text: `${entry.track.label} `,
      tone: "label",
      dot: palette.resolve(entry.track.color),
    });
    parts.push({ text: config.formatValue(value), tone: "value" });
  }
  return { marks, parts, value: values[0]?.value ?? 0 };
}

function candleReadout(
  config: EngineConfig,
  input: HoverInput,
  palette: LivePalette,
  time: number
) {
  const candle = candleAt(input.candles, config.candleWidth, time);
  if (!candle) return null;
  const format = config.formatValue;
  const parts: ReadoutPart[] = [{ text: config.formatTime(candle.time), tone: "label" }];
  for (const [label, value] of [
    ["O", candle.open],
    ["H", candle.high],
    ["L", candle.low],
    ["C", candle.close],
  ] as const) {
    parts.push({ text: `   ${label} `, tone: "label" });
    parts.push({ text: format(value), tone: "value" });
  }
  const color = candle.close >= candle.open ? palette.good : palette.bad;
  return { marks: [{ y: input.layout.toY(candle.close), color }], parts, value: candle.close };
}

function stepHover(
  state: EngineState,
  config: EngineConfig,
  input: HoverInput,
  palette: LivePalette,
  ms: number
): CrosshairPaint | null {
  const point = hoverTime(state, config, input);
  const readout = point
    ? input.candleView
      ? candleReadout(config, input, palette, point.time)
      : lineReadout(config, input, palette, point.time)
    : null;
  const active = point && readout ? { x: point.x, time: point.time, readout } : null;
  const target = active ? 1 : 0;
  state.hover.amount = state.calm ? target : approach(state.hover.amount, target, 0.25, ms);
  if (state.hover.amount < 0.01) state.hover.amount = 0;
  const next: LiveHover | null = active
    ? {
        time: active.time,
        value: active.readout.value,
        x: active.x,
        y: input.layout.toY(active.readout.value),
      }
    : null;
  if (!sameHover(next, state.hover.reported)) {
    state.hover.reported = next;
    config.onHover?.(next);
  }
  if (active) {
    state.hover.paint = {
      x: active.x,
      amount: state.hover.amount,
      limitX: input.layout.width,
      marks: active.readout.marks,
      parts: active.readout.parts,
    };
  } else if (state.hover.amount === 0) {
    state.hover.paint = null;
  }
  if (!state.hover.paint) return null;
  return { ...state.hover.paint, amount: state.hover.amount };
}

export type { VisibleTrack };
export { stepHover };
