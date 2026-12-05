import { type RefObject, useEffect, useRef } from "react";
import {
  brushStroke,
  buildLayers,
  composeFrame,
  composeStill,
  readFonts,
  type WordmarkLayers,
} from "./wordmark-layers";

type Point = { x: number; y: number };

const draftFor = 1600;
const dryFor = 4200;

function easeOut(progress: number) {
  return 1 - (1 - progress) ** 4;
}

function prefersReducedMotion() {
  return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function fontsReady(canvas: HTMLCanvasElement) {
  const fonts = readFonts(canvas);
  return Promise.all([
    document.fonts.load(`700 64px ${fonts.brand}`),
    document.fonts.load(`italic 400 64px ${fonts.serif}`),
  ]).catch(() => []);
}

export function usePaintWordmark(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  onFirstStroke: () => void
) {
  const firstStroke = useRef(onFirstStroke);
  useEffect(() => {
    firstStroke.current = onFirstStroke;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const still = prefersReducedMotion();
    let layers: WordmarkLayers | null = null;
    let frame = 0;
    let draftStart = 0;
    let lastStroke = 0;
    let last: Point | null = null;
    let painted = false;
    let disposed = false;

    const drafted = (now: number) =>
      draftStart === 0 ? 0 : easeOut(Math.min(1, (now - draftStart) / draftFor));

    const tick = (now: number) => {
      frame = 0;
      if (!layers) return;
      composeFrame(canvas, layers, drafted(now));
      const settling = drafted(now) < 1 || now - lastStroke < dryFor;
      if (settling) frame = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (still || frame || !layers) return;
      frame = requestAnimationFrame(tick);
    };

    const rebuild = () => {
      if (disposed) return;
      layers = buildLayers(canvas, host.clientWidth);
      if (still) composeStill(canvas, layers);
      else {
        composeFrame(canvas, layers, drafted(performance.now()));
        wake();
      }
    };

    const pointOf = (event: PointerEvent): Point => {
      const box = canvas.getBoundingClientRect();
      return { x: event.clientX - box.left, y: event.clientY - box.top };
    };

    const move = (event: PointerEvent) => {
      if (!layers || still) return;
      const point = pointOf(event);
      brushStroke(layers, last ?? point, point);
      last = point;
      lastStroke = performance.now();
      if (!painted) {
        painted = true;
        firstStroke.current();
      }
      wake();
    };

    const leave = () => {
      last = null;
    };

    const sighted = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting) || draftStart) return;
      draftStart = performance.now();
      wake();
    });

    const resized = new ResizeObserver(() => rebuild());
    fontsReady(canvas).then(() => {
      rebuild();
      resized.observe(host);
      sighted.observe(host);
    });
    document.fonts.addEventListener("loadingdone", rebuild);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      document.fonts.removeEventListener("loadingdone", rebuild);
      disposed = true;
      cancelAnimationFrame(frame);
      resized.disconnect();
      sighted.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [canvasRef]);
}
