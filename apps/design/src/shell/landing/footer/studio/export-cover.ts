import { boxOf, drawStrokes, type Stroke } from "./stroke-draw";

const cover = { width: 1500, height: 500, scale: 2 };
const art = { left: 90, top: 56, right: 1410, bottom: 392 };
const siteUrl = "design.locusgraph.com";

type CoverFonts = { brand: string; serif: string; mono: string };

function coverFonts(element: HTMLElement): CoverFonts {
  const style = getComputedStyle(element);
  const font = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  return {
    brand: font("--font-brand", "ui-sans-serif, system-ui, sans-serif"),
    serif: '"Literata Variable", Georgia, serif',
    mono: font("--font-mono", "ui-monospace, monospace"),
  };
}

function paintGround(context: CanvasRenderingContext2D, paint: string) {
  context.fillStyle = "#111110";
  context.fillRect(0, 0, cover.width, cover.height);
  context.fillStyle = "rgba(238, 238, 236, 0.035)";
  for (let x = 0; x < cover.width; x += 5) context.fillRect(x, 0, 1, cover.height);
  const glow = context.createRadialGradient(750, 0, 0, 750, 0, 620);
  glow.addColorStop(0, paint);
  glow.addColorStop(1, "transparent");
  context.globalAlpha = 0.16;
  context.fillStyle = glow;
  context.fillRect(0, 0, cover.width, cover.height);
  context.globalAlpha = 1;
}

function paintArt(context: CanvasRenderingContext2D, strokes: Stroke[]) {
  const box = boxOf(strokes);
  if (!box) return;
  const width = art.right - art.left;
  const height = art.bottom - art.top;
  const fit = Math.min(width / box.width, height / box.height, 2.4);
  const x = art.left + (width - box.width * fit) / 2 - box.x * fit;
  const y = art.top + (height - box.height * fit) / 2 - box.y * fit;
  context.save();
  context.translate(x, y);
  context.scale(fit, fit);
  drawStrokes(context, strokes);
  context.restore();
}

function paintCredit(context: CanvasRenderingContext2D, fonts: CoverFonts, paint: string) {
  const baseline = 452;
  context.textBaseline = "alphabetic";
  context.font = `400 14px ${fonts.mono}`;
  context.fillStyle = "#8f8e88";
  context.fillText("Painted in", art.left, baseline);
  const after = art.left + context.measureText("Painted in ").width + 6;
  context.font = `700 26px ${fonts.brand}`;
  context.fillStyle = "#eeeeec";
  context.fillText("locus", after, baseline);
  const serifAt = after + context.measureText("locus").width + 3;
  context.font = `italic 400 26px ${fonts.serif}`;
  context.fillStyle = paint;
  context.fillText("design", serifAt, baseline);
  context.font = `400 14px ${fonts.mono}`;
  context.fillStyle = "#8f8e88";
  context.textAlign = "right";
  context.fillText(siteUrl, art.right, baseline);
  context.textAlign = "left";
  context.fillStyle = "rgba(238, 238, 236, 0.12)";
  context.fillRect(art.left, 412, art.right - art.left, 1);
}

export function renderCover(element: HTMLElement, strokes: Stroke[]) {
  const canvas = document.createElement("canvas");
  canvas.width = cover.width * cover.scale;
  canvas.height = cover.height * cover.scale;
  const context = canvas.getContext("2d");
  if (!context) return null;
  const paint = getComputedStyle(element).getPropertyValue("--brand-brush").trim() || "#ff6b3d";
  context.scale(cover.scale, cover.scale);
  paintGround(context, paint);
  paintArt(context, strokes);
  paintCredit(context, coverFonts(element), paint);
  return canvas;
}

export function downloadCover(element: HTMLElement, strokes: Stroke[]) {
  const canvas = renderCover(element, strokes);
  return new Promise<boolean>((resolve) => {
    if (!canvas) return resolve(false);
    canvas.toBlob((blob) => {
      if (!blob) return resolve(false);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "locus-design-cover.png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      resolve(true);
    }, "image/png");
  });
}
