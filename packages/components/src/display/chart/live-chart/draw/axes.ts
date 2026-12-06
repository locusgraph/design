import type { ChartLayout, EngineState } from "../engine/state";
import type { LiveReferenceLine } from "../live-chart-types";
import { isMultipleOf, timeStep, valueStep } from "../math/scale";
import { approach } from "../math/series";
import { type LivePalette, rgba } from "../palette";

function edgeFade(distance: number, zone: number) {
  return Math.max(0, Math.min(1, distance / zone));
}

function fadeLabels(
  state: EngineState,
  labels: Map<number, number>,
  targets: Map<number, number>,
  ms: number
) {
  for (const key of targets.keys()) if (!labels.has(key)) labels.set(key, 0);
  for (const [key, alpha] of labels) {
    const target = targets.get(key) ?? 0;
    const next = state.calm ? target : approach(alpha, target, target >= alpha ? 0.18 : 0.12, ms);
    if (next < 0.01 && target === 0) labels.delete(key);
    else labels.set(key, Math.abs(next - target) < 0.02 ? target : next);
  }
}

function gridValue(value: number) {
  return Number(value.toPrecision(12));
}

function drawGrid(
  context: CanvasRenderingContext2D,
  layout: ChartLayout,
  palette: LivePalette,
  state: EngineState,
  formatValue: (value: number) => string,
  ms: number,
  tagY: number | null
) {
  const clearOfTag = (y: number) =>
    tagY === null ? 1 : Math.max(0, Math.min(1, (Math.abs(y - tagY) - 11) / 8));
  const spread = layout.max - layout.min;
  if (spread <= 0) return;
  const pixelsPerUnit = layout.chartHeight / spread;
  const coarse = valueStep(spread, pixelsPerUnit, 36, state.gridStep);
  state.gridStep = coarse;
  const fine = coarse / 2;
  const fineAlpha = Math.max(0, Math.min(1, (fine * pixelsPerUnit - 40) / 20));
  const targets = new Map<number, number>();
  const lastStep = Math.floor(layout.max / fine);
  for (let step = Math.ceil(layout.min / fine); step <= lastStep; step++) {
    const value = gridValue(step * fine);
    const y = layout.toY(value);
    const fromEdge = Math.min(y - layout.top, layout.bottom - y);
    const weight = isMultipleOf(value, coarse) ? 1 : fineAlpha;
    targets.set(value, weight * edgeFade(fromEdge, 28));
  }
  fadeLabels(state, state.gridLabels, targets, ms);
  context.save();
  context.font = palette.labelFont;
  context.textAlign = "left";
  context.textBaseline = "middle";
  context.lineWidth = 1;
  for (const [value, alpha] of state.gridLabels) {
    if (alpha < 0.02) continue;
    const y = Math.round(layout.toY(value)) + 0.5;
    if (y < layout.top - 8 || y > layout.bottom + 8) continue;
    context.strokeStyle = rgba(palette.border, alpha);
    context.beginPath();
    context.moveTo(layout.left, y);
    context.lineTo(layout.right, y);
    context.stroke();
    context.fillStyle = rgba(palette.muted, alpha * clearOfTag(y));
    context.fillText(formatValue(value), layout.right + 10, y);
  }
  context.restore();
}

function drawTimeAxis(
  context: CanvasRenderingContext2D,
  layout: ChartLayout,
  palette: LivePalette,
  state: EngineState,
  targetSeconds: number,
  formatTime: (time: number) => string,
  ms: number
) {
  const step = timeStep(targetSeconds, layout.chartWidth / targetSeconds);
  const targets = new Map<number, number>();
  const start = Math.ceil((layout.from - step) / step) * step;
  for (let time = start; time <= layout.to + step && targets.size < 30; time += step) {
    const x = layout.toX(time);
    targets.set(Math.round(time * 100), edgeFade(Math.min(x - layout.left, layout.right - x), 44));
  }
  fadeLabels(state, state.timeLabels, targets, ms);
  const baseline = Math.round(layout.bottom) + 0.5;
  context.save();
  context.strokeStyle = rgba(palette.border, 1);
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(layout.left, baseline);
  context.lineTo(layout.right, baseline);
  context.stroke();
  context.font = palette.labelFont;
  context.textAlign = "center";
  context.textBaseline = "top";
  let lastRight = Number.NEGATIVE_INFINITY;
  const ordered = [...state.timeLabels].sort(([first], [second]) => first - second);
  for (const [key, alpha] of ordered) {
    if (alpha < 0.02) continue;
    const x = layout.toX(key / 100);
    const text = formatTime(key / 100);
    const half = context.measureText(text).width / 2;
    if (x - half < lastRight + 8 || x - half < layout.left || x + half > layout.right) continue;
    lastRight = x + half;
    context.fillStyle = rgba(palette.muted, alpha);
    context.fillText(text, x, baseline + 8);
  }
  context.restore();
}

function drawReferenceLine(
  context: CanvasRenderingContext2D,
  layout: ChartLayout,
  palette: LivePalette,
  line: LiveReferenceLine,
  alpha: number
) {
  const y = Math.round(layout.toY(line.value)) + 0.5;
  if (y < layout.top || y > layout.bottom) return;
  context.save();
  context.globalAlpha *= alpha;
  context.strokeStyle = rgba(palette.muted, 0.55);
  context.setLineDash([4, 4]);
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(layout.left, y);
  context.lineTo(layout.right, y);
  context.stroke();
  if (line.label) {
    context.font = palette.labelFont;
    context.textBaseline = "bottom";
    context.fillStyle = rgba(palette.muted, 1);
    context.fillText(line.label, layout.left + 4, y - 4);
  }
  context.restore();
}

export { drawGrid, drawReferenceLine, drawTimeAxis };
