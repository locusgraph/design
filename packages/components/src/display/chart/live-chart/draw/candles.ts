import type { ChartLayout } from "../engine/state";
import type { LiveCandle } from "../live-chart-types";
import { type LivePalette, rgba } from "../palette";

type CandlePaint = {
  candles: LiveCandle[];
  width: number;
  liveTime: number | null;
  hoverTime: number | null;
  scrubAmount: number;
  alpha: number;
  reveal: number;
  clockMs: number;
  calm: boolean;
};

function candleBody(layout: ChartLayout, seconds: number) {
  const slot = (seconds * layout.chartWidth) / (layout.to - layout.from);
  const body = Math.max(1, slot * 0.62);
  return { body, wick: body > 4 ? 1 : 0.75 };
}

function candleAlpha(paint: CandlePaint, candle: LiveCandle) {
  if (paint.hoverTime === null || paint.scrubAmount < 0.01) return 1;
  const hovered = paint.hoverTime >= candle.time && paint.hoverTime < candle.time + paint.width;
  return hovered ? 1 : 1 - paint.scrubAmount * 0.55;
}

function drawCandles(
  context: CanvasRenderingContext2D,
  layout: ChartLayout,
  palette: LivePalette,
  paint: CandlePaint
) {
  if (paint.alpha < 0.01 || paint.candles.length === 0) return;
  const { body, wick } = candleBody(layout, paint.width);
  const middle = layout.top + layout.chartHeight / 2;
  const grow = (y: number) => middle + (y - middle) * paint.reveal;
  context.save();
  context.beginPath();
  context.rect(layout.left, layout.top - 2, layout.chartWidth, layout.chartHeight + 4);
  context.clip();
  for (const candle of paint.candles) {
    const centre = layout.toX(candle.time + paint.width / 2);
    if (centre + body / 2 < layout.left || centre - body / 2 > layout.right) continue;
    const rising = candle.close >= candle.open;
    const live = candle.time === paint.liveTime;
    const breathe = live && !paint.calm ? 0.88 + Math.sin(paint.clockMs * 0.004) * 0.12 : 1;
    context.globalAlpha = paint.alpha * candleAlpha(paint, candle) * breathe;
    const color = rgba(rising ? palette.good : palette.bad, 1);
    const top = grow(layout.toY(Math.max(candle.open, candle.close)));
    const bottom = grow(layout.toY(Math.min(candle.open, candle.close)));
    context.fillStyle = color;
    context.fillRect(
      centre - wick / 2,
      grow(layout.toY(candle.high)),
      wick,
      grow(layout.toY(candle.low)) - grow(layout.toY(candle.high))
    );
    context.fillRect(centre - body / 2, top, body, Math.max(1, bottom - top));
  }
  context.restore();
}

export type { CandlePaint };
export { drawCandles };
