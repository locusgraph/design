"use client";

import { useEffect, useRef } from "react";

const pitch = 6;
const cellSize = 4;
const twinkleShare = 0.05;
const noReserve = { width: 0, height: 0 };

type CellOrder = { columns: number; rows: number; open: number; order: Uint16Array };
type Reserve = { width: number; height: number };

function noiseAt(seed: number, index: number) {
  let hash = Math.imul(seed ^ Math.imul(index + 1, 2654435761), 1274126177) >>> 0;
  hash = Math.imul(hash ^ (hash >>> 15), 2246822519) >>> 0;
  return ((hash ^ (hash >>> 13)) >>> 0) / 4294967296;
}

function orderCells(seed: number, columns: number, rows: number, reserve: Reserve): CellOrder {
  const count = columns * rows;
  const ranks = new Float32Array(count);
  const reservedColumns = Math.ceil(reserve.width / pitch);
  const reservedRows = Math.ceil(reserve.height / pitch);
  let open = count;
  for (let index = 0; index < count; index++) {
    const row = Math.floor(index / columns);
    const depth = rows > 1 ? row / (rows - 1) : 1;
    const underLabel = row < reservedRows && index % columns < reservedColumns;
    if (underLabel) open -= 1;
    ranks[index] = noiseAt(seed, index) * 0.55 + (1 - depth) * 0.45 + (underLabel ? 2 : 0);
  }
  const sorted = Array.from({ length: count }, (_, index) => index).sort(
    (first, second) => (ranks[first] ?? 0) - (ranks[second] ?? 0)
  );
  return { columns, rows, open, order: Uint16Array.from(sorted) };
}

function easeOutQuart(progress: number) {
  return 1 - (1 - progress) ** 4;
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type FieldState = { shown: number; time: number; order: CellOrder | null; reserve: Reserve };

function paint(canvas: HTMLCanvasElement, seed: number, twinkle: boolean, state: FieldState) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(width * ratio)) canvas.width = Math.round(width * ratio);
  if (canvas.height !== Math.round(height * ratio)) canvas.height = Math.round(height * ratio);
  const context = canvas.getContext("2d");
  if (!context) return;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  const columns = Math.max(0, Math.floor((width - 4) / pitch));
  const rows = Math.max(0, Math.floor((height - 4) / pitch));
  if (columns * rows === 0) return;
  if (state.order?.columns !== columns || state.order.rows !== rows) {
    state.order = orderCells(seed, columns, rows, state.reserve);
  }
  const { order, open } = state.order;
  const litCount = Math.round(state.shown * open);
  context.fillStyle = getComputedStyle(canvas).color;
  const offsetX = (width - columns * pitch + pitch - cellSize) / 2;
  const offsetY = (height - rows * pitch + pitch - cellSize) / 2;
  for (let position = 0; position < order.length; position++) {
    const index = order[position] ?? 0;
    let alpha = position < litCount ? 0.85 : 0.14;
    if (twinkle && noiseAt(seed + 3, index) < twinkleShare) {
      const wave = Math.sin(state.time / 900 + noiseAt(seed + 7, index) * 40);
      alpha = 0.14 + 0.6 * Math.max(0, wave) ** 6;
    }
    context.globalAlpha = alpha;
    context.fillRect(
      offsetX + (index % columns) * pitch,
      offsetY + Math.floor(index / columns) * pitch,
      cellSize,
      cellSize
    );
  }
}

function CellField({
  lit,
  seed,
  twinkle = false,
  revealKey,
  reserve = noReserve,
}: {
  reserve?: Reserve;
  lit: number;
  seed: number;
  twinkle?: boolean;
  revealKey?: string | number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef<FieldState>({ shown: 0, time: 0, order: null, reserve });
  const shownReveal = useRef<string | number | undefined | null>(null);
  const target = Math.min(1, Math.max(0, lit));

  useEffect(() => {
    const element = canvas.current;
    state.current.reserve = reserve;
    state.current.order = null;
    if (element) paint(element, seed, twinkle, state.current);
  }, [reserve, seed, twinkle]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const redraw = () => paint(element, seed, twinkle, state.current);
    const resize = new ResizeObserver(redraw);
    resize.observe(element);
    const theme = new MutationObserver(redraw);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      resize.disconnect();
      theme.disconnect();
    };
  }, [seed, twinkle]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const revealing = shownReveal.current !== revealKey;
    shownReveal.current = revealKey;
    const from = revealing ? 0 : state.current.shown;
    const duration = revealing ? 760 : 520;
    if (reducedMotion() || from === target) {
      state.current.shown = target;
      paint(element, seed, twinkle, state.current);
      return;
    }
    const startedAt = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      state.current.shown = from + (target - from) * easeOutQuart(progress);
      paint(element, seed, twinkle, state.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, revealKey, seed, twinkle]);

  useEffect(() => {
    const element = canvas.current;
    if (!element || !twinkle || reducedMotion()) return;
    let frame = 0;
    let last = 0;
    let visible = true;
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    watch.observe(element);
    const loop = (now: number) => {
      if (visible && !document.hidden && now - last > 80) {
        last = now;
        state.current.time = now;
        paint(element, seed, twinkle, state.current);
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
    };
  }, [seed, twinkle]);

  return <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />;
}

export { CellField };
