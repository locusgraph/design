type StrokePoint = { x: number; y: number; width: number };

type StrokeColor = { paint: string; accent: string };

type Stroke = { points: StrokePoint[]; color: StrokeColor };

type StrokeBox = { x: number; y: number; width: number; height: number };

function widthFor(speed: number) {
  return Math.min(11, Math.max(2.5, 11 - speed * 3.2));
}

function traceStroke(context: CanvasRenderingContext2D, points: StrokePoint[]) {
  for (let index = 1; index < points.length; index += 1) {
    const from = points[index - 1]!;
    const to = points[index]!;
    context.lineWidth = (from.width + to.width) / 2;
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();
  }
}

function drawDab(context: CanvasRenderingContext2D, point: StrokePoint) {
  context.beginPath();
  context.arc(point.x, point.y, point.width / 2, 0, Math.PI * 2);
  context.fill();
}

function traceHighlight(context: CanvasRenderingContext2D, points: StrokePoint[]) {
  const [first, ...rest] = points;
  if (!first || rest.length === 0) return;
  const average = points.reduce((sum, point) => sum + point.width, 0) / points.length;
  context.lineWidth = Math.max(1, average * 0.28);
  context.beginPath();
  context.moveTo(first.x - 1, first.y - 1);
  for (const point of rest) context.lineTo(point.x - 1, point.y - 1);
  context.stroke();
}

function drawStroke(context: CanvasRenderingContext2D, stroke: Stroke) {
  const [first] = stroke.points;
  if (!first) return;
  context.strokeStyle = stroke.color.paint;
  context.fillStyle = stroke.color.paint;
  if (stroke.points.length === 1) drawDab(context, first);
  traceStroke(context, stroke.points);
  context.globalAlpha = 0.45;
  context.strokeStyle = stroke.color.accent;
  traceHighlight(context, stroke.points);
  context.globalAlpha = 1;
}

function drawStrokes(context: CanvasRenderingContext2D, strokes: Stroke[]) {
  context.lineCap = "round";
  context.lineJoin = "round";
  for (const stroke of strokes) drawStroke(context, stroke);
}

function boxOf(strokes: Stroke[]): StrokeBox | null {
  const points = strokes.flatMap((stroke) => stroke.points);
  if (points.length === 0) return null;
  const pad = 12;
  const left = Math.min(...points.map((point) => point.x)) - pad;
  const top = Math.min(...points.map((point) => point.y)) - pad;
  const right = Math.max(...points.map((point) => point.x)) + pad;
  const bottom = Math.max(...points.map((point) => point.y)) + pad;
  return { x: left, y: top, width: right - left, height: bottom - top };
}

export {
  boxOf,
  drawStroke,
  drawStrokes,
  type Stroke,
  type StrokeBox,
  type StrokeColor,
  type StrokePoint,
  widthFor,
};
