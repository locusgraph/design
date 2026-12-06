import { type RefObject, useEffect, useId, useRef } from "react";
import { brushTip } from "../../../logo/brush-paths";
import { Paintbrush } from "../../../logo/paintbrush";
import type { StrokeColor } from "./stroke-draw";

const cursorSize = 44;
const tip = {
  x: ((brushTip.x + 16) / 32) * cursorSize,
  y: ((brushTip.y + 16) / 32) * cursorSize,
};

function prefersReducedMotion() {
  return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function useBrushFollow(cursorRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const cursor = cursorRef.current;
    const host = cursor?.parentElement;
    if (!cursor || !host) return;
    const follow = prefersReducedMotion() ? 1 : 0.38;
    const target = { x: 0, y: 0 };
    const shown = { x: 0, y: 0, tilt: 0 };
    let frame = 0;

    const place = () => {
      cursor.style.transform = `translate3d(${shown.x - tip.x}px, ${shown.y - tip.y}px, 0) rotate(${shown.tilt}deg)`;
    };

    const tick = () => {
      const dx = target.x - shown.x;
      const dy = target.y - shown.y;
      shown.x += dx * follow;
      shown.y += dy * follow;
      const lean = follow === 1 ? 0 : Math.max(-16, Math.min(16, dx * 0.9));
      shown.tilt += (lean - shown.tilt) * 0.2;
      place();
      const resting = Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1 && Math.abs(shown.tilt) < 0.1;
      frame = resting ? 0 : requestAnimationFrame(tick);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = host.getBoundingClientRect();
      target.x = event.clientX - box.left;
      target.y = event.clientY - box.top;
      if (!cursor.hasAttribute("data-visible")) {
        shown.x = target.x;
        shown.y = target.y;
        cursor.setAttribute("data-visible", "");
      }
      const overControl =
        event.target instanceof Element && event.target.closest("a, button, [data-studio-toolbar]");
      cursor.toggleAttribute("data-lift", Boolean(overControl));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => cursor.removeAttribute("data-visible");
    const press = () => cursor.setAttribute("data-press", "");
    const release = () => cursor.removeAttribute("data-press");

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
    };
  }, [cursorRef]);
}

export function BrushCursor({ color }: { color: StrokeColor }) {
  const cursor = useRef<HTMLDivElement>(null);
  const id = useId().replaceAll(":", "");
  useBrushFollow(cursor);
  return (
    <div
      ref={cursor}
      aria-hidden
      className="studio-cursor pointer-events-none absolute top-0 left-0 z-30"
      style={{ width: cursorSize, height: cursorSize, transformOrigin: `${tip.x}px ${tip.y}px` }}
    >
      <svg
        viewBox="-16 -16 32 32"
        className="studio-cursor-body size-full overflow-visible"
        style={{ transformOrigin: `${tip.x}px ${tip.y}px` }}
      >
        <Paintbrush
          id={`cursor-${id}`}
          palette={{ ink: "#eeeeec", ground: "#111110", paint: color.paint, hair: color.accent }}
        />
      </svg>
    </div>
  );
}
