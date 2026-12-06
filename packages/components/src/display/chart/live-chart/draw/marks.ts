import type { ChartLayout } from "../engine/state";
import type { LiveMomentum } from "../live-chart-types";
import { type LivePalette, type Rgb, rgba } from "../palette";

const pulseEveryMs = 1600;
const pulseForMs = 900;

type DotPaint = {
  x: number;
  y: number;
  color: Rgb;
  alpha: number;
  pulse: boolean;
  dim: number;
  clockMs: number;
  ringed: boolean;
};

function drawLiveDot(context: CanvasRenderingContext2D, palette: LivePalette, dot: DotPaint) {
  const base = context.globalAlpha * dot.alpha;
  if (base < 0.01) return;
  context.save();
  const pulseShare = (dot.clockMs % pulseEveryMs) / pulseForMs;
  if (dot.pulse && dot.dim < 0.3 && pulseShare < 1) {
    context.globalAlpha = base * 0.32 * (1 - pulseShare) * (1 - dot.dim * 3);
    context.beginPath();
    context.arc(dot.x, dot.y, 6 + pulseShare * 10, 0, Math.PI * 2);
    context.strokeStyle = rgba(dot.color, 1);
    context.lineWidth = 1.25;
    context.stroke();
  }
  context.globalAlpha = base;
  if (dot.ringed) {
    context.beginPath();
    context.arc(dot.x, dot.y, 5.5, 0, Math.PI * 2);
    context.fillStyle = rgba(palette.surface, 1);
    context.fill();
    context.strokeStyle = rgba(palette.border, 1);
    context.lineWidth = 1;
    context.stroke();
  }
  context.beginPath();
  context.arc(dot.x, dot.y, dot.ringed ? 3 : 2.75, 0, Math.PI * 2);
  context.fillStyle = rgba(dot.color, 1 - dot.dim * 0.6);
  context.fill();
  context.restore();
}

function momentumColor(palette: LivePalette, momentum: LiveMomentum) {
  if (momentum === "up") return palette.good;
  if (momentum === "down") return palette.bad;
  return palette.faint;
}

type TagPaint = {
  y: number;
  text: string;
  color: Rgb;
  momentum: LiveMomentum | null;
  alpha: number;
};

function drawLevelLine(
  context: CanvasRenderingContext2D,
  layout: ChartLayout,
  color: Rgb,
  y: number,
  alpha: number
) {
  context.save();
  context.globalAlpha *= alpha;
  context.setLineDash([2, 3]);
  context.strokeStyle = rgba(color, 0.45);
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(layout.left, Math.round(y) + 0.5);
  context.lineTo(layout.right, Math.round(y) + 0.5);
  context.stroke();
  context.restore();
}

function drawValueTag(
  context: CanvasRenderingContext2D,
  layout: ChartLayout,
  palette: LivePalette,
  tag: TagPaint
) {
  if (tag.alpha < 0.01) return;
  context.save();
  context.globalAlpha *= tag.alpha;
  context.font = palette.readoutFont;
  const textWidth = context.measureText(tag.text).width;
  const height = 20;
  const x = Math.round(layout.right + 4);
  const width = Math.min(layout.width - x, Math.ceil(textWidth + 14));
  const y = Math.round(Math.max(1, Math.min(layout.height - height - 1, tag.y - height / 2)));
  context.fillStyle = rgba(palette.surface, 1);
  context.fillRect(x, y, width, height);
  context.strokeStyle = rgba(palette.border, 1);
  context.lineWidth = 1;
  context.strokeRect(x + 0.5, y + 0.5, width - 1, height - 1);
  context.fillStyle = rgba(tag.momentum ? momentumColor(palette, tag.momentum) : tag.color, 1);
  context.fillRect(x, y, 2, height);
  context.fillStyle = rgba(palette.foreground, 1);
  context.textBaseline = "middle";
  context.textAlign = "left";
  context.fillText(tag.text, x + 8, y + height / 2 + 0.5, width - 10);
  context.restore();
}

export type { DotPaint, TagPaint };
export { drawLevelLine, drawLiveDot, drawValueTag, momentumColor };
