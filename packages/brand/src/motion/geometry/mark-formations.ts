import { markRays } from "./mark-rays";

type Ray = {
  pr: number;
  pa: number;
  a: number;
  l: number;
  r1: number;
  r2: number;
  w: number;
  o: number;
};

const TAU = Math.PI * 2;
const COUNT = markRays.length;

function polar(x: number, y: number) {
  return { pr: Math.hypot(x, y), pa: Math.atan2(y, x) };
}

const MARK: Ray[] = markRays.map(([x1, y1, x2, y2, r1, r2, w]) => ({
  ...polar((x1 + x2) / 2, (y1 + y2) / 2),
  a: Math.atan2(y2 - y1, x2 - x1),
  l: Math.hypot(x2 - x1, y2 - y1),
  r1,
  r2,
  w: w * 0.9,
  o: 1,
}));

const DISTANCE = MARK.map((ray) => ray.pr);
const MAX_DISTANCE = Math.max(...DISTANCE);
const REACH = DISTANCE.map((distance) => distance / MAX_DISTANCE);
const diagonal = MARK.map((ray) => Math.cos(ray.pa) * ray.pr - Math.sin(ray.pa) * ray.pr);
const ACROSS = diagonal.map(
  (value) => (value - Math.min(...diagonal)) / (Math.max(...diagonal) - Math.min(...diagonal))
);
const SLOT = new Array<number>(COUNT);
MARK.map((ray, index) => ({ bearing: ray.pa, index }))
  .sort((left, right) => left.bearing - right.bearing)
  .forEach(({ index }, slot) => {
    SLOT[index] = slot;
  });

function ringRay(slot: number, inner: number, outer: number, turn = 0): Ray {
  const angle = -Math.PI / 2 + (slot / COUNT) * TAU + turn;
  return {
    pr: (inner + outer) / 2,
    pa: angle,
    a: angle,
    l: outer - inner,
    r1: 0.12,
    r2: 0.3,
    w: 0.34,
    o: 1,
  };
}

const POINT: Ray[] = MARK.map((ray) => ({ ...ray, pr: 0, l: 0, r1: 0.9, r2: 0.9, w: 0.9 }));
const BURST: Ray[] = MARK.map((_, index) => ringRay(SLOT[index] ?? 0, 4.4, 12.2));
const BURST_THIRD: Ray[] = MARK.map((_, index) => ringRay(SLOT[index] ?? 0, 4.4, 12.2, TAU / 3));
const BURST_TWO_THIRDS: Ray[] = MARK.map((_, index) =>
  ringRay(SLOT[index] ?? 0, 4.4, 12.2, (2 * TAU) / 3)
);
const HALO: Ray[] = MARK.map((_, index) => ({
  ...ringRay(SLOT[index] ?? 0, 4.6, 7.4),
  r1: 0.1,
  r2: 0.2,
  w: 0.2,
}));

function centreOf(ray: Ray) {
  return { x: Math.cos(ray.pa) * ray.pr, y: Math.sin(ray.pa) * ray.pr };
}

function reachFromInnerEnd(ray: Ray, factor: number): Ray {
  const centre = centreOf(ray);
  const shift = (ray.l * (factor - 1)) / 2;
  return {
    ...ray,
    ...polar(centre.x + Math.cos(ray.a) * shift, centre.y + Math.sin(ray.a) * shift),
    l: ray.l * factor,
  };
}

function shiftRay(ray: Ray, dx: number, dy: number): Ray {
  const centre = centreOf(ray);
  return { ...ray, ...polar(centre.x + dx, centre.y + dy) };
}

function shortestTurn(from: number, to: number) {
  return ((((to - from) % TAU) + TAU * 1.5) % TAU) - TAU / 2;
}

function mixRay(from: Ray, to: Ray, progress: number): Ray {
  const mix = (start: number, end: number) => start + (end - start) * progress;
  return {
    pr: mix(from.pr, to.pr),
    pa: from.pa + shortestTurn(from.pa, to.pa) * progress,
    a: from.a + shortestTurn(from.a, to.a) * progress,
    l: mix(from.l, to.l),
    r1: mix(from.r1, to.r1),
    r2: mix(from.r2, to.r2),
    w: mix(from.w, to.w),
    o: mix(from.o, to.o),
  };
}

function rayPath(ray: Ray) {
  const { a, l, r1, r2, w } = ray;
  const { x: cx, y: cy } = centreOf(ray);
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const nx = -uy;
  const ny = ux;
  const x1 = cx - (ux * l) / 2;
  const y1 = cy - (uy * l) / 2;
  const x2 = cx + (ux * l) / 2;
  const y2 = cy + (uy * l) / 2;
  const bulge = Math.max(0, 2 * w - (r1 + r2) / 2);
  const point = (x: number, y: number) => `${x.toFixed(3)} ${y.toFixed(3)}`;
  return [
    `M${point(x1 + nx * r1, y1 + ny * r1)}`,
    `Q${point(cx + nx * bulge, cy + ny * bulge)} ${point(x2 + nx * r2, y2 + ny * r2)}`,
    `A${r2.toFixed(3)} ${r2.toFixed(3)} 0 0 0 ${point(x2 - nx * r2, y2 - ny * r2)}`,
    `Q${point(cx - nx * bulge, cy - ny * bulge)} ${point(x1 - nx * r1, y1 - ny * r1)}`,
    `A${r1.toFixed(3)} ${r1.toFixed(3)} 0 0 0 ${point(x1 + nx * r1, y1 + ny * r1)}Z`,
  ].join("");
}

export {
  ACROSS,
  BURST,
  BURST_THIRD,
  BURST_TWO_THIRDS,
  COUNT,
  DISTANCE,
  HALO,
  MARK,
  MAX_DISTANCE,
  mixRay,
  POINT,
  polar,
  type Ray,
  REACH,
  rayPath,
  reachFromInnerEnd,
  SLOT,
  shiftRay,
  TAU,
};
