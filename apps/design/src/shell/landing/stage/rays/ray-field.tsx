import { useEffect, useRef } from "react";
import { revealAt } from "../../motion/use-reveal";
import { drawRays, type Ink, type Pointer, stepRays } from "./draw-rays";
import { buildRays, type Ray } from "./ray-geometry";

const focusY = 340;

function readInk(canvas: HTMLCanvasElement): Ink {
  const style = getComputedStyle(canvas);
  return {
    line: style.color,
    accent: style.getPropertyValue("--brand-brush").trim() || style.color,
  };
}

function canAttract() {
  return (
    matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function useMagneticRays(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !host || !context) return;
    const pointer: Pointer = { x: 0, y: 0, active: false };
    let rays: Ray[] = [];
    let ink = readInk(canvas);
    let frame = 0;
    const paint = () => {
      const scale = devicePixelRatio || 1;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      drawRays(context, rays, ink);
    };
    const tick = () => {
      frame = 0;
      const moving = stepRays(rays, pointer);
      paint();
      if (moving || pointer.active) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const scale = devicePixelRatio || 1;
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      rays = buildRays(width, height, focusY);
      paint();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      pointer.active = true;
      wake();
    };
    const leave = () => {
      pointer.active = false;
      wake();
    };
    const retheme = () => {
      ink = readInk(canvas);
      paint();
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const theme = new MutationObserver(retheme);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const attract = canAttract();
    if (attract) {
      host.addEventListener("pointermove", move);
      host.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      theme.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [canvasRef]);
}

export function RayField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useMagneticRays(canvas);
  return (
    <canvas
      ref={canvas}
      style={revealAt(760)}
      aria-hidden
      className="landing-ray-field reveal-fade pointer-events-none absolute inset-x-0 top-0 h-[40rem] w-full"
    />
  );
}
