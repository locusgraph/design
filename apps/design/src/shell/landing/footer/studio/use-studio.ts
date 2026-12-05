import { type RefObject, useEffect, useRef, useState } from "react";
import { downloadCover } from "./export-cover";
import { drawStroke, drawStrokes, type Stroke, type StrokeColor, widthFor } from "./stroke-draw";

function startsOnControl(event: PointerEvent) {
  return (
    event.target instanceof Element &&
    Boolean(event.target.closest("a, button, input, [data-studio-toolbar]"))
  );
}

export function useStudio(canvasRef: RefObject<HTMLCanvasElement | null>, color: StrokeColor) {
  const strokes = useRef<Stroke[]>([]);
  const currentColor = useRef(color);
  const redrawRef = useRef<() => void>(() => {});
  const [count, setCount] = useState(0);

  useEffect(() => {
    currentColor.current = color;
  }, [color]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !host || !context) return;
    let active: Stroke | null = null;
    let last = { x: 0, y: 0, t: 0 };

    const redraw = () => {
      context.save();
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.restore();
      drawStrokes(context, strokes.current);
    };
    redrawRef.current = redraw;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(host.clientWidth * dpr);
      canvas.height = Math.round(host.clientHeight * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.lineCap = "round";
      context.lineJoin = "round";
      redraw();
    };

    const pointOf = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      return { x: event.clientX - box.left, y: event.clientY - box.top };
    };

    const down = (event: PointerEvent) => {
      if (event.button !== 0 || event.pointerType === "touch" || startsOnControl(event)) return;
      const point = pointOf(event);
      active = { points: [{ ...point, width: widthFor(0) }], color: currentColor.current };
      strokes.current.push(active);
      last = { ...point, t: event.timeStamp };
      drawStroke(context, active);
      host.setAttribute("data-painting", "");
      host.setPointerCapture(event.pointerId);
      event.preventDefault();
    };

    const move = (event: PointerEvent) => {
      if (!active) return;
      const point = pointOf(event);
      const elapsed = Math.max(1, event.timeStamp - last.t);
      const speed = Math.hypot(point.x - last.x, point.y - last.y) / elapsed;
      const previous = active.points[active.points.length - 1]!;
      const next = { ...point, width: widthFor(speed) };
      active.points.push(next);
      drawStroke(context, { points: [previous, next], color: active.color });
      last = { ...point, t: event.timeStamp };
    };

    const up = () => {
      if (!active) return;
      active = null;
      redraw();
      host.removeAttribute("data-painting");
      setCount(strokes.current.length);
    };

    const resized = new ResizeObserver(resize);
    resized.observe(host);
    host.addEventListener("pointerdown", down);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerup", up);
    host.addEventListener("pointercancel", up);
    return () => {
      resized.disconnect();
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerup", up);
      host.removeEventListener("pointercancel", up);
    };
  }, [canvasRef]);

  const undo = () => {
    strokes.current.pop();
    redrawRef.current();
    setCount(strokes.current.length);
  };

  const clear = () => {
    strokes.current = [];
    redrawRef.current();
    setCount(0);
  };

  const save = () => {
    const host = canvasRef.current?.parentElement;
    if (!host || strokes.current.length === 0) return Promise.resolve(false);
    return downloadCover(host, strokes.current);
  };

  return { count, undo, clear, save };
}
