import {
  dotPattern,
  drawWords,
  dryTrail,
  layoutWordmark,
  paintGradient,
  stampBrush,
  type WordmarkFonts,
  type WordmarkInk,
  type WordmarkLayout,
} from "./paint-canvas";

type WordmarkLayers = {
  layout: WordmarkLayout;
  width: number;
  dpr: number;
  draft: HTMLCanvasElement;
  painted: HTMLCanvasElement;
  trail: HTMLCanvasElement;
  scratch: HTMLCanvasElement;
};

const draftAlpha = 0.34;
const dryEachFrame = 0.022;

function blankCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function context2d(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D is not available");
  return context;
}

function readFonts(element: HTMLElement): WordmarkFonts {
  const brand = getComputedStyle(element).getPropertyValue("--font-brand").trim();
  return {
    brand: brand || "ui-sans-serif, system-ui, sans-serif",
    serif: '"Literata Variable", Georgia, serif',
  };
}

function readInk(element: HTMLElement): WordmarkInk {
  const style = getComputedStyle(element);
  const value = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  return {
    ink: value("--locus-foreground", "#eeeeec"),
    paint: value("--brand-brush", "#ff6b3d"),
    hair: value("--brand-brush-hair", "#d9ad6f"),
  };
}

function buildLayers(canvas: HTMLCanvasElement, width: number): WordmarkLayers {
  const fonts = readFonts(canvas);
  const ink = readInk(canvas);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const layout = layoutWordmark(context2d(canvas), width, fonts);
  const pixelWidth = Math.round(width * dpr);
  const pixelHeight = Math.round(layout.height * dpr);
  canvas.width = pixelWidth;
  canvas.height = pixelHeight;
  canvas.style.height = `${layout.height}px`;

  const draft = blankCanvas(pixelWidth, pixelHeight);
  const draftContext = context2d(draft);
  draftContext.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawWords(draftContext, layout, fonts, { locus: ink.ink, design: ink.ink });
  draftContext.globalCompositeOperation = "source-in";
  draftContext.fillStyle = dotPattern(ink.ink);
  draftContext.fillRect(0, 0, width, layout.height);

  const painted = blankCanvas(pixelWidth, pixelHeight);
  const paintedContext = context2d(painted);
  paintedContext.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawWords(paintedContext, layout, fonts, {
    locus: ink.ink,
    design: paintGradient(paintedContext, layout, ink, width),
  });

  const trail = blankCanvas(pixelWidth, pixelHeight);
  context2d(trail).setTransform(dpr, 0, 0, dpr, 0, 0);
  const scratch = blankCanvas(pixelWidth, pixelHeight);
  return { layout, width, dpr, draft, painted, trail, scratch };
}

function brushStroke(
  layers: WordmarkLayers,
  from: { x: number; y: number },
  to: { x: number; y: number }
) {
  const trail = context2d(layers.trail);
  const radius = layers.layout.size * 0.3;
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  const steps = Math.max(1, Math.ceil(distance / (radius * 0.3)));
  for (let step = 1; step <= steps; step += 1) {
    const progress = step / steps;
    stampBrush(
      trail,
      from.x + (to.x - from.x) * progress,
      from.y + (to.y - from.y) * progress,
      radius
    );
  }
}

function composeFrame(canvas: HTMLCanvasElement, layers: WordmarkLayers, drafted: number) {
  const context = context2d(canvas);
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.save();
  context.beginPath();
  context.rect(0, 0, canvas.width * drafted, canvas.height);
  context.clip();
  context.globalAlpha = draftAlpha;
  context.drawImage(layers.draft, 0, 0);
  context.restore();

  const trail = context2d(layers.trail);
  trail.save();
  trail.setTransform(1, 0, 0, 1, 0, 0);
  dryTrail(trail, dryEachFrame);
  trail.restore();

  const scratch = context2d(layers.scratch);
  scratch.globalCompositeOperation = "source-over";
  scratch.clearRect(0, 0, layers.scratch.width, layers.scratch.height);
  scratch.drawImage(layers.painted, 0, 0);
  scratch.globalCompositeOperation = "destination-in";
  scratch.drawImage(layers.trail, 0, 0);
  context.drawImage(layers.scratch, 0, 0);
}

function composeStill(canvas: HTMLCanvasElement, layers: WordmarkLayers) {
  const context = context2d(canvas);
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(layers.painted, 0, 0);
}

export { brushStroke, buildLayers, composeFrame, composeStill, readFonts, type WordmarkLayers };
