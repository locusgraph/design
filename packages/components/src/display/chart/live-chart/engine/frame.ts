import { drawGrid, drawReferenceLine, drawTimeAxis } from "../draw/axes";
import { drawCandles } from "../draw/candles";
import { drawCrosshair } from "../draw/crosshair";
import { drawIdle, drawTrack } from "../draw/curve";
import { drawLevelLine, drawLiveDot, drawValueTag } from "../draw/marks";
import type { LiveCandle } from "../live-chart-types";
import { candlesBetween, closesOf, momentumOf, pointsBetween } from "../math/series";
import type { ScreenPoint } from "../math/spline";
import type { LivePalette } from "../palette";
import { stepHover, type VisibleTrack } from "./hover";
import { type ChartLayout, createLayout, type EngineConfig, type EngineState } from "./state";
import { stepLiveCandle, stepPause, stepRange, stepToward, stepTrack, stepWindow } from "./steps";

type FrameResult = { empty: boolean };

function withLiveCandle(candles: LiveCandle[], live: LiveCandle | null) {
  if (!live) return candles;
  return [...candles.filter((candle) => candle.time !== live.time), live];
}

function screenPoints(layout: ChartLayout, entry: VisibleTrack, now: number): ScreenPoint[] {
  const clampY = (y: number) => Math.max(layout.top, Math.min(layout.bottom, y));
  const points: ScreenPoint[] = entry.visible.map((point, index) => [
    layout.toX(point.time),
    clampY(layout.toY(index === entry.visible.length - 1 ? entry.motion.value : point.value)),
  ]);
  points.push([layout.toX(now), clampY(layout.toY(entry.motion.value))]);
  return points;
}

function renderFrame(
  context: CanvasRenderingContext2D,
  state: EngineState,
  config: EngineConfig,
  palette: LivePalette,
  ms: number,
  clockMs: number
): FrameResult {
  const now = stepPause(state, config, ms);
  const candleView = config.mode === "candle";
  state.lineShare = stepToward(state, state.lineShare, candleView ? 0 : 1, 0.16, ms);
  state.loading = stepToward(state, state.loading, config.loading ? 1 : 0, 0.1, ms);
  const stepped = config.tracks.map((track) => stepTrack(state, config, track, ms));
  const liveCandle = stepLiveCandle(state, config, ms);
  const allCandles = withLiveCandle(state.pause.frozenCandles ?? config.candles, liveCandle);
  const hasData = candleView
    ? allCandles.length >= 2
    : stepped.some((entry) => !entry.track.hidden && entry.points.length >= 2);
  const revealTarget = !config.loading && hasData ? 1 : 0;
  state.reveal = stepToward(state, state.reveal, revealTarget, revealTarget ? 0.08 : 0.16, ms);
  const moving = stepWindow(state, config, clockMs);
  const seconds = state.window.shown;
  const to = now + seconds * (config.tag && !config.multi ? 0.05 : 0.02);
  const from = to - seconds;
  const newest = to - (to - now) * state.pause.progress;
  const tracks: VisibleTrack[] = stepped.map((entry) => ({
    track: entry.track,
    motion: entry.motion,
    visible: pointsBetween(entry.points, from, newest),
  }));
  const candles = candlesBetween(allCandles, config.candleWidth, from, to);
  const lineValues = tracks
    .filter((entry) => entry.motion.alpha > 0.05 && state.lineShare > 0.01)
    .flatMap((entry) => [...entry.visible.map((point) => point.value), entry.motion.value]);
  const range = stepRange(
    state,
    config,
    lineValues,
    state.lineShare < 0.99 ? candles : [],
    ms,
    state.height,
    moving
  );
  const layout = createLayout(state.width, state.height, { from, to }, range);
  if (!hasData && state.reveal < 0.01) {
    drawIdle(context, layout, palette, state.loading, clockMs, state.calm);
    return { empty: !config.loading };
  }
  const single = tracks[0];
  const tagShown = config.tag && !config.multi && state.reveal > 0.6;
  const latestCandle = liveCandle ?? allCandles.at(-1);
  const tagValue = candleView
    ? (latestCandle?.close ?? single?.motion.value ?? 0)
    : (single?.motion.value ?? 0);
  const tagY = Math.max(layout.top, Math.min(layout.bottom, layout.toY(tagValue)));
  context.globalAlpha = state.reveal;
  if (config.grid) {
    drawGrid(context, layout, palette, state, config.formatValue, ms, tagShown ? tagY : null);
  }
  drawTimeAxis(context, layout, palette, state, config.windowSeconds, config.formatTime, ms);
  if (config.referenceLine) drawReferenceLine(context, layout, palette, config.referenceLine, 1);
  context.globalAlpha = 1;
  const crosshair = stepHover(
    state,
    config,
    { layout, now, tracks, candles, candleView },
    palette,
    ms
  );
  const scrubX = crosshair && crosshair.amount > 0.01 ? crosshair.x : null;
  drawCandles(context, layout, palette, {
    candles,
    width: config.candleWidth,
    liveTime: liveCandle?.time ?? null,
    hoverTime: crosshair
      ? layout.from + ((crosshair.x - layout.left) / layout.chartWidth) * (layout.to - layout.from)
      : null,
    scrubAmount: state.hover.amount,
    alpha: 1 - state.lineShare,
    reveal: state.reveal,
    clockMs,
    calm: state.calm,
  });
  for (const entry of tracks) {
    if (entry.visible.length < 1) continue;
    const color = palette.resolve(entry.track.color);
    const alpha = entry.motion.alpha * state.lineShare;
    const points = screenPoints(layout, entry, now);
    drawTrack(context, layout, palette, {
      points,
      color,
      alpha,
      fill: config.fill && !config.multi,
      reveal: state.reveal,
      scrubX,
      scrubAmount: state.hover.amount,
      clockMs,
      calm: state.calm,
    });
    const tip = points.at(-1);
    if (!tip || state.reveal < 0.6) continue;
    const ready = (state.reveal - 0.6) / 0.4;
    if (!config.multi && config.tag) drawLevelLine(context, layout, color, tip[1], ready * alpha);
    drawLiveDot(context, palette, {
      x: tip[0],
      y: tip[1],
      color,
      alpha: ready * alpha,
      pulse: config.pulse && !state.calm && !config.paused,
      dim: state.hover.amount,
      clockMs,
      ringed: !config.multi,
    });
  }
  if (tagShown) {
    const momentum =
      config.momentum === false
        ? null
        : config.momentum === true
          ? momentumOf(candleView ? closesOf(candles) : (single?.visible ?? []))
          : config.momentum;
    drawValueTag(context, layout, palette, {
      y: tagY,
      text: config.formatValue(tagValue),
      color: palette.resolve(single?.track.color ?? "currentColor"),
      momentum,
      alpha: (state.reveal - 0.6) / 0.4,
    });
  }
  if (crosshair) drawCrosshair(context, layout, palette, crosshair);
  return { empty: false };
}

export { renderFrame };
