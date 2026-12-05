import { type Ray, rayLength, tierAlphas, turnToward } from "./ray-geometry";

type Pointer = { x: number; y: number; active: boolean };
type Ink = { line: string; accent: string };

const reach = 150;
const follow = 0.16;

function pullAt(ray: Ray, pointer: Pointer) {
  if (!pointer.active) return 0;
  const distance = Math.hypot(pointer.x - ray.x, pointer.y - ray.y);
  if (distance >= reach) return 0;
  return (1 - distance / reach) ** 2;
}

function stepRays(rays: Ray[], pointer: Pointer) {
  let moving = false;
  for (const ray of rays) {
    const pull = pullAt(ray, pointer);
    const toPointer = Math.atan2(pointer.y - ray.y, pointer.x - ray.x);
    const target =
      pull > 0 ? ray.base + turnToward(ray.base, toPointer) * Math.min(1, pull * 1.6) : ray.base;
    const turn = turnToward(ray.angle, target) * follow;
    const grow = (1 + pull * 0.9 - ray.stretch) * follow;
    ray.angle += turn;
    ray.stretch += grow;
    ray.pull += (pull - ray.pull) * follow;
    if (Math.abs(turn) > 0.0005 || Math.abs(grow) > 0.0005 || ray.pull > 0.002) moving = true;
  }
  return moving;
}

function strokeRay(context: CanvasRenderingContext2D, ray: Ray) {
  const half = (rayLength * ray.stretch) / 2;
  const dx = Math.cos(ray.angle) * half;
  const dy = Math.sin(ray.angle) * half;
  context.moveTo(ray.x - dx, ray.y - dy);
  context.lineTo(ray.x + dx, ray.y + dy);
}

function drawBatch(context: CanvasRenderingContext2D, rays: Ray[], color: string, alpha: number) {
  if (rays.length === 0) return;
  context.globalAlpha = alpha;
  context.strokeStyle = color;
  context.beginPath();
  for (const ray of rays) strokeRay(context, ray);
  context.stroke();
}

function drawRays(context: CanvasRenderingContext2D, rays: Ray[], ink: Ink) {
  const { width, height } = context.canvas;
  context.clearRect(0, 0, width, height);
  context.lineCap = "round";
  context.lineWidth = 1.8;
  const resting = tierAlphas.map(() => [] as Ray[]);
  const accents: Ray[] = [];
  const pulled: Ray[] = [];
  for (const ray of rays) {
    if (ray.accent) accents.push(ray);
    else if (ray.pull > 0.02) pulled.push(ray);
    else resting[ray.tier]?.push(ray);
  }
  resting.forEach((batch, tier) => {
    drawBatch(context, batch, ink.line, tierAlphas[tier] ?? 0);
  });
  for (const ray of pulled) {
    drawBatch(context, [ray], ink.line, Math.min(1, (tierAlphas[ray.tier] ?? 0) + ray.pull * 0.8));
  }
  context.lineWidth = 2.2;
  drawBatch(context, accents, ink.accent, 1);
  context.globalAlpha = 1;
}

export { drawRays, type Ink, type Pointer, stepRays };
