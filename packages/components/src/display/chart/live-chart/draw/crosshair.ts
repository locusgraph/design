import type { ChartLayout } from "../engine/state";
import { type LivePalette, type Rgb, rgba } from "../palette";

type ReadoutPart = { text: string; tone: "value" | "label"; dot?: Rgb };

type CrosshairPaint = {
  x: number;
  marks: { y: number; color: Rgb }[];
  parts: ReadoutPart[];
  amount: number;
  limitX: number;
};

function measureParts(context: CanvasRenderingContext2D, parts: ReadoutPart[]) {
  return parts.map((part) => (part.dot ? 10 : 0) + context.measureText(part.text).width);
}

function drawReadout(
  context: CanvasRenderingContext2D,
  layout: ChartLayout,
  palette: LivePalette,
  paint: CrosshairPaint
) {
  context.font = palette.readoutFont;
  const widths = measureParts(context, paint.parts);
  const total = widths.reduce((sum, width) => sum + width, 0);
  const x = Math.max(layout.left + 2, Math.min(paint.limitX - total, paint.x - total / 2));
  const y = layout.top - 6;
  context.textBaseline = "middle";
  context.textAlign = "left";
  context.lineJoin = "round";
  let cursor = x;
  paint.parts.forEach((part, index) => {
    let textX = cursor;
    if (part.dot) {
      context.fillStyle = rgba(part.dot, 1);
      context.beginPath();
      context.arc(cursor + 3, y, 3, 0, Math.PI * 2);
      context.fill();
      textX += 10;
    }
    context.strokeStyle = rgba(palette.surface, 1);
    context.lineWidth = 4;
    context.strokeText(part.text, textX, y);
    context.fillStyle = rgba(part.tone === "value" ? palette.foreground : palette.muted, 1);
    context.fillText(part.text, textX, y);
    cursor += widths[index] ?? 0;
  });
}

function drawCrosshair(
  context: CanvasRenderingContext2D,
  layout: ChartLayout,
  palette: LivePalette,
  paint: CrosshairPaint
) {
  if (paint.amount < 0.01) return;
  context.save();
  const x = Math.round(paint.x) + 0.5;
  context.globalAlpha = paint.amount;
  context.strokeStyle = rgba(palette.muted, 0.5);
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(x, layout.top);
  context.lineTo(x, layout.bottom);
  context.stroke();
  const radius = 3.5 * Math.min(1, paint.amount * 3);
  for (const mark of paint.marks) {
    context.beginPath();
    context.arc(paint.x, mark.y, radius + 1.5, 0, Math.PI * 2);
    context.fillStyle = rgba(palette.surface, 1);
    context.fill();
    context.beginPath();
    context.arc(paint.x, mark.y, radius, 0, Math.PI * 2);
    context.fillStyle = rgba(mark.color, 1);
    context.fill();
  }
  if (paint.amount > 0.1 && layout.width >= 280) drawReadout(context, layout, palette, paint);
  context.restore();
}

export type { CrosshairPaint, ReadoutPart };
export { drawCrosshair };
