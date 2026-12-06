"use client";

import { type RefObject, useEffect, useRef, useState } from "react";
import { createColorReader, type LivePalette, readPalette } from "../palette";
import { renderFrame } from "./frame";
import { createEngineState, type EngineConfig, type EngineState } from "./state";

function fitCanvas(canvas: HTMLCanvasElement, state: EngineState) {
  const ratio = Math.min(window.devicePixelRatio || 1, 3);
  const width = Math.round(state.width * ratio);
  const height = Math.round(state.height * ratio);
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  const context = canvas.getContext("2d");
  context?.setTransform(ratio, 0, 0, ratio, 0, 0);
  context?.clearRect(0, 0, state.width, state.height);
  return context;
}

function trackPointer(host: HTMLElement, state: EngineState) {
  const place = (event: PointerEvent) => {
    state.hover.x = event.clientX - host.getBoundingClientRect().left;
  };
  const leave = (event: PointerEvent) => {
    if (event.type === "pointerleave" || event.pointerType !== "mouse") state.hover.x = null;
  };
  host.addEventListener("pointermove", place);
  host.addEventListener("pointerdown", place);
  host.addEventListener("pointerleave", leave);
  host.addEventListener("pointerup", leave);
  host.addEventListener("pointercancel", leave);
  return () => {
    host.removeEventListener("pointermove", place);
    host.removeEventListener("pointerdown", place);
    host.removeEventListener("pointerleave", leave);
    host.removeEventListener("pointerup", leave);
    host.removeEventListener("pointercancel", leave);
  };
}

function useLiveEngine(
  hostRef: RefObject<HTMLDivElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  config: EngineConfig
) {
  const configRef = useRef(config);
  const [empty, setEmpty] = useState(false);

  useEffect(() => {
    configRef.current = config;
  });

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const state = createEngineState(configRef.current);
    const reader = createColorReader(host);
    let palette: LivePalette = readPalette(host, reader.read);
    const rethemed = () => {
      reader.forget();
      palette = readPalette(host, reader.read);
    };
    const theme = new MutationObserver(rethemed);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });
    const resize = new ResizeObserver(([entry]) => {
      state.width = entry?.contentRect.width ?? host.clientWidth;
      state.height = entry?.contentRect.height ?? host.clientHeight;
    });
    resize.observe(host);
    let onScreen = true;
    const sight = new IntersectionObserver(([entry]) => {
      onScreen = entry?.isIntersecting ?? true;
    });
    sight.observe(host);
    const stopPointer = trackPointer(host, state);
    const calmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let shownEmpty = false;
    let frame = 0;
    let last = performance.now();
    const draw = (clockMs: number) => {
      const ms = Math.min(clockMs - last, 100);
      last = clockMs;
      state.calm = calmQuery.matches;
      if (onScreen && !document.hidden && state.width > 0 && state.height > 0) {
        const context = fitCanvas(canvas, state);
        if (context) {
          const result = renderFrame(context, state, configRef.current, palette, ms, clockMs);
          if (result.empty !== shownEmpty) {
            shownEmpty = result.empty;
            setEmpty(result.empty);
          }
        }
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      theme.disconnect();
      resize.disconnect();
      sight.disconnect();
      stopPointer();
      reader.dispose();
    };
  }, [hostRef, canvasRef]);

  return { empty };
}

export { useLiveEngine };
