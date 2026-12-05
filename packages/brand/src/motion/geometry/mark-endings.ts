import { COUNT, MARK, polar, type Ray } from "./mark-formations";

type Stroke = { points: [number, number][]; order: number[] };

const strokeWeight = 0.62;

function strokeSegments(points: [number, number][]) {
  return points.slice(1).map((end, index) => {
    const start = points[index] ?? end;
    return { start, end, length: Math.hypot(end[0] - start[0], end[1] - start[1]) };
  });
}

function drawStrokes(strokes: Stroke[]) {
  const rays = new Array<Ray>(COUNT);
  const rank = new Array<number>(COUNT);
  let drawn = 0;
  for (const stroke of strokes) {
    const segments = strokeSegments(stroke.points);
    const total = segments.reduce((sum, segment) => sum + segment.length, 0);
    const spacing = total / stroke.order.length;
    stroke.order.forEach((rayIndex, position) => {
      let along = (position + 0.5) * spacing;
      const segment =
        segments.find((candidate) => {
          if (along <= candidate.length) return true;
          along -= candidate.length;
          return false;
        }) ?? segments[segments.length - 1];
      if (!segment) return;
      const progress = Math.min(1, along / segment.length);
      const x = segment.start[0] + (segment.end[0] - segment.start[0]) * progress;
      const y = segment.start[1] + (segment.end[1] - segment.start[1]) * progress;
      rays[rayIndex] = {
        ...polar(x, y),
        a: Math.atan2(segment.end[1] - segment.start[1], segment.end[0] - segment.start[0]),
        l: spacing * 1.15,
        r1: strokeWeight,
        r2: strokeWeight,
        w: strokeWeight,
        o: 1,
      };
      rank[rayIndex] = (drawn + position) / (COUNT - 1);
    });
    drawn += stroke.order.length;
  }
  return { rays, rank };
}

function orderBy(indexes: number[], key: (ray: Ray) => number) {
  return [...indexes].sort((left, right) => key(MARK[left]!) - key(MARK[right]!));
}

const allRays = MARK.map((_, index) => index);
const xOf = (ray: Ray) => Math.cos(ray.pa) * ray.pr;
const yOf = (ray: Ray) => Math.sin(ray.pa) * ray.pr;

const tick = drawStrokes([
  {
    points: [
      [-8.2, 0.2],
      [-3.1, 5.3],
      [8.6, -6.6],
    ],
    order: orderBy(allRays, xOf),
  },
]);

const byDiagonal = orderBy(allRays, (ray) => xOf(ray) * yOf(ray));
const half = Math.ceil(COUNT / 2);

const cross = drawStrokes([
  {
    points: [
      [-7.4, -7.4],
      [7.4, 7.4],
    ],
    order: orderBy(byDiagonal.slice(half), xOf),
  },
  {
    points: [
      [7.4, -7.4],
      [-7.4, 7.4],
    ],
    order: orderBy(byDiagonal.slice(0, half), (ray) => -xOf(ray)),
  },
]);

const TICK = tick.rays;
const TICK_RANK = tick.rank;
const CROSS = cross.rays;
const CROSS_RANK = cross.rank;

export { CROSS, CROSS_RANK, TICK, TICK_RANK };
