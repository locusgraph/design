import type { ChartLayout } from "../engine/state";
import { type ScreenPoint, traceSpline } from "../math/spline";
import { type LivePalette, mixRgb, type Rgb, rgba } from "../palette";

const waveHeight = 0.07;

function waveY(share: number, middle: number, height: number, clockMs: number) {
  const drift = clockMs * 0.001;
  return (
    middle +
    height *
      waveHeight *
      (Math.sin(share * 9.4 + drift) * 0.55 +
        Math.sin(share * 15.7 + drift * 1.3) * 0.3 +
        Math.sin(share * 4.2 + drift * 0.7) * 0.15)
  );
}

function breath(clockMs: number, calm: boolean) {
  return calm ? 0.26 : 0.22 + 0.08 * Math.sin((clockMs / 1200) * Math.PI);
}

function drawIdle(
  context: CanvasRenderingContext2D,
  layout: ChartLayout,
  palette: LivePalette,
  loading: number,
  clockMs: number,
  calm: boolean
) {
  const middle = layout.top + layout.chartHeight / 2;
  const wave: ScreenPoint[] = [];
  for (let step = 0; step <= 32; step++) {
    const share = step / 32;
    const flat = layout.bottom;
    const wavy = waveY(share, middle, layout.chartHeight, calm ? 0 : clockMs);
    wave.push([layout.left + share * layout.chartWidth, flat + (wavy - flat) * loading]);
  }
  context.save();
  context.beginPath();
  context.moveTo(wave[0]?.[0] ?? 0, wave[0]?.[1] ?? 0);
  traceSpline(context, wave);
  context.strokeStyle = rgba(palette.faint, breath(clockMs, calm) * (0.6 + loading * 0.4));
  context.lineWidth = 1.5;
  context.setLineDash(loading > 0.5 ? [] : [2, 4]);
  context.lineCap = "round";
  context.stroke();
  context.restore();
}

type TrackPaint = {
  points: ScreenPoint[];
  color: Rgb;
  alpha: number;
  fill: boolean;
  reveal: number;
  scrubX: number | null;
  scrubAmount: number;
  clockMs: number;
  calm: boolean;
};

function revealPoints(layout: ChartLayout, paint: TrackPaint): ScreenPoint[] {
  if (paint.reveal >= 1) return paint.points;
  const middle = layout.top + layout.chartHeight / 2;
  const clock = paint.calm ? 0 : paint.clockMs;
  return paint.points.map(([x, y]) => {
    const share = Math.min(1, Math.max(0, (x - layout.left) / layout.chartWidth));
    const fromCentre = Math.abs(share - 0.5) * 2;
    const local = Math.min(1, Math.max(0, (paint.reveal - fromCentre * 0.4) / 0.6));
    const base = waveY(share, middle, layout.chartHeight, clock);
    return [x, base + (y - base) * local];
  });
}

function strokeCurve(
  context: CanvasRenderingContext2D,
  layout: ChartLayout,
  points: ScreenPoint[],
  stroke: string,
  fill: CanvasGradient | null
) {
  const first = points[0];
  const last = points.at(-1);
  if (!first || !last) return;
  if (fill) {
    context.beginPath();
    context.moveTo(first[0], layout.bottom);
    context.lineTo(first[0], first[1]);
    traceSpline(context, points);
    context.lineTo(last[0], layout.bottom);
    context.closePath();
    context.fillStyle = fill;
    context.fill();
  }
  context.beginPath();
  context.moveTo(first[0], first[1]);
  traceSpline(context, points);
  context.strokeStyle = stroke;
  context.lineWidth = 1.75;
  context.lineJoin = "round";
  context.lineCap = "round";
  context.stroke();
}

function drawTrack(
  context: CanvasRenderingContext2D,
  layout: ChartLayout,
  palette: LivePalette,
  paint: TrackPaint
) {
  if (paint.points.length < 2 || paint.alpha < 0.01) return;
  const points = revealPoints(layout, paint);
  const tint = Math.min(1, paint.reveal * 3);
  const color = mixRgb(palette.faint, paint.color, tint);
  const lineAlpha =
    paint.reveal >= 1
      ? 1
      : breath(paint.clockMs, paint.calm) + (1 - breath(paint.clockMs, paint.calm)) * paint.reveal;
  let fill: CanvasGradient | null = null;
  if (paint.fill) {
    fill = context.createLinearGradient(0, layout.top, 0, layout.bottom);
    fill.addColorStop(0, rgba(paint.color, 0.14 * paint.reveal));
    fill.addColorStop(1, rgba(paint.color, 0));
  }
  context.save();
  context.beginPath();
  context.rect(layout.left - 1, layout.top - 2, layout.chartWidth + 2, layout.chartHeight + 4);
  context.clip();
  const base = context.globalAlpha * paint.alpha;
  const split = paint.scrubX;
  if (split === null) {
    context.globalAlpha = base;
    strokeCurve(context, layout, points, rgba(color, lineAlpha), fill);
  } else {
    context.save();
    context.beginPath();
    context.rect(0, 0, split, layout.height);
    context.clip();
    context.globalAlpha = base;
    strokeCurve(context, layout, points, rgba(color, lineAlpha), fill);
    context.restore();
    context.beginPath();
    context.rect(split, 0, layout.width - split, layout.height);
    context.clip();
    context.globalAlpha = base * (1 - paint.scrubAmount * 0.6);
    strokeCurve(context, layout, points, rgba(color, lineAlpha), fill);
  }
  context.restore();
}

export type { TrackPaint };
export { drawIdle, drawTrack };
