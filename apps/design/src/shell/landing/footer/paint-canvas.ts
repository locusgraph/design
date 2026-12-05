type WordmarkInk = { ink: string; paint: string; hair: string };

type WordmarkLayout = {
  size: number;
  baseline: number;
  height: number;
  locusWidth: number;
  gap: number;
};

type WordmarkFonts = { brand: string; serif: string };

const dotStep = 7;
const dotRadius = 1.15;

function fontsOf(size: number, fonts: WordmarkFonts) {
  return {
    locus: `700 ${size}px ${fonts.brand}`,
    design: `italic 400 ${size}px ${fonts.serif}`,
  };
}

function layoutWordmark(
  context: CanvasRenderingContext2D,
  width: number,
  fonts: WordmarkFonts
): WordmarkLayout {
  const probe = 100;
  const probeFonts = fontsOf(probe, fonts);
  context.font = probeFonts.locus;
  const locus = context.measureText("locus").width;
  context.font = probeFonts.design;
  const design = context.measureText("design").width;
  const gap = probe * 0.12;
  const size = (probe * width) / (locus + gap + design);
  const scale = size / probe;
  return {
    size,
    baseline: size * 0.86,
    height: Math.ceil(size * 1.12),
    locusWidth: locus * scale,
    gap: gap * scale,
  };
}

function drawWords(
  context: CanvasRenderingContext2D,
  layout: WordmarkLayout,
  fonts: WordmarkFonts,
  colors: { locus: string | CanvasGradient; design: string | CanvasGradient }
) {
  const shaped = fontsOf(layout.size, fonts);
  context.textBaseline = "alphabetic";
  context.font = shaped.locus;
  context.fillStyle = colors.locus;
  context.fillText("locus", 0, layout.baseline);
  context.font = shaped.design;
  context.fillStyle = colors.design;
  context.fillText("design", layout.locusWidth + layout.gap, layout.baseline);
}

function dotPattern(ink: string) {
  const tile = document.createElement("canvas");
  tile.width = dotStep;
  tile.height = dotStep;
  const context = tile.getContext("2d");
  if (!context) return ink;
  context.fillStyle = ink;
  context.beginPath();
  context.arc(dotStep / 2, dotStep / 2, dotRadius, 0, Math.PI * 2);
  context.fill();
  return context.createPattern(tile, "repeat") ?? ink;
}

function paintGradient(
  context: CanvasRenderingContext2D,
  layout: WordmarkLayout,
  ink: WordmarkInk,
  width: number
) {
  const start = layout.locusWidth + layout.gap;
  const gradient = context.createLinearGradient(start, 0, width, layout.height);
  gradient.addColorStop(0, ink.paint);
  gradient.addColorStop(1, ink.hair);
  return gradient;
}

function stampBrush(trail: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  const dab = trail.createRadialGradient(x, y, 0, x, y, radius);
  dab.addColorStop(0, "rgba(0,0,0,0.95)");
  dab.addColorStop(0.5, "rgba(0,0,0,0.6)");
  dab.addColorStop(1, "rgba(0,0,0,0)");
  trail.globalCompositeOperation = "source-over";
  trail.fillStyle = dab;
  trail.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function dryTrail(trail: CanvasRenderingContext2D, amount: number) {
  trail.globalCompositeOperation = "destination-out";
  trail.fillStyle = `rgba(0,0,0,${amount})`;
  trail.fillRect(0, 0, trail.canvas.width, trail.canvas.height);
}

export {
  dotPattern,
  drawWords,
  dryTrail,
  layoutWordmark,
  paintGradient,
  stampBrush,
  type WordmarkFonts,
  type WordmarkInk,
  type WordmarkLayout,
};
