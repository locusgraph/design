type ScreenPoint = [number, number];

function secantSlopes(points: ScreenPoint[]) {
  const widths: number[] = [];
  const slopes: number[] = [];
  for (let index = 0; index < points.length - 1; index++) {
    const [x0, y0] = points[index] ?? [0, 0];
    const [x1, y1] = points[index + 1] ?? [0, 0];
    const width = x1 - x0;
    widths.push(width);
    slopes.push(width === 0 ? 0 : (y1 - y0) / width);
  }
  return { widths, slopes };
}

function monotoneTangents(slopes: number[]) {
  const count = slopes.length + 1;
  const tangents = new Array<number>(count).fill(0);
  tangents[0] = slopes[0] ?? 0;
  tangents[count - 1] = slopes[count - 2] ?? 0;
  for (let index = 1; index < count - 1; index++) {
    const before = slopes[index - 1] ?? 0;
    const after = slopes[index] ?? 0;
    tangents[index] = before * after <= 0 ? 0 : (before + after) / 2;
  }
  for (let index = 0; index < slopes.length; index++) {
    const slope = slopes[index] ?? 0;
    if (slope === 0) {
      tangents[index] = 0;
      tangents[index + 1] = 0;
      continue;
    }
    const alpha = (tangents[index] ?? 0) / slope;
    const beta = (tangents[index + 1] ?? 0) / slope;
    const length = alpha * alpha + beta * beta;
    if (length > 9) {
      const scale = 3 / Math.sqrt(length);
      tangents[index] = scale * alpha * slope;
      tangents[index + 1] = scale * beta * slope;
    }
  }
  return tangents;
}

function traceSpline(context: CanvasRenderingContext2D, points: ScreenPoint[]) {
  if (points.length < 2) return;
  if (points.length === 2) {
    const [x, y] = points[1] ?? [0, 0];
    context.lineTo(x, y);
    return;
  }
  const { widths, slopes } = secantSlopes(points);
  const tangents = monotoneTangents(slopes);
  for (let index = 0; index < points.length - 1; index++) {
    const [x0, y0] = points[index] ?? [0, 0];
    const [x1, y1] = points[index + 1] ?? [0, 0];
    const third = (widths[index] ?? 0) / 3;
    context.bezierCurveTo(
      x0 + third,
      y0 + (tangents[index] ?? 0) * third,
      x1 - third,
      y1 - (tangents[index + 1] ?? 0) * third,
      x1,
      y1
    );
  }
}

export type { ScreenPoint };
export { traceSpline };
