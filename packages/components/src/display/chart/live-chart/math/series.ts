import type { LiveCandle, LiveMomentum, LivePoint } from "../live-chart-types";

const frameMs = 1000 / 60;

function approach(current: number, target: number, speed: number, elapsedMs: number) {
  const factor = 1 - (1 - speed) ** (elapsedMs / frameMs);
  return current + (target - current) * factor;
}

function settle(value: number, target: number, epsilon: number) {
  return Math.abs(value - target) < epsilon ? target : value;
}

function valueAt(points: LivePoint[], time: number) {
  const first = points[0];
  const last = points.at(-1);
  if (!first || !last) return null;
  if (time <= first.time) return first.value;
  if (time >= last.time) return last.value;
  let low = 0;
  let high = points.length - 1;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if ((points[middle]?.time ?? 0) <= time) low = middle;
    else high = middle;
  }
  const before = points[low] ?? first;
  const after = points[high] ?? last;
  const span = after.time - before.time;
  if (span === 0) return before.value;
  return before.value + (after.value - before.value) * ((time - before.time) / span);
}

function pointsBetween(points: LivePoint[], from: number, to: number) {
  return points.filter((point) => point.time >= from - 2 && point.time <= to);
}

function candlesBetween(candles: LiveCandle[], width: number, from: number, to: number) {
  return candles.filter((candle) => candle.time + width >= from && candle.time <= to);
}

function candleAt(candles: LiveCandle[], width: number, time: number) {
  return candles.find((candle) => time >= candle.time && time < candle.time + width) ?? null;
}

function closesOf(candles: LiveCandle[]): LivePoint[] {
  return candles.map((candle) => ({ time: candle.time, value: candle.close }));
}

function momentumOf(points: LivePoint[], lookback = 20): LiveMomentum {
  if (points.length < 5) return "flat";
  const recent = points.slice(-lookback).map((point) => point.value);
  const spread =
    recent.reduce((top, value) => Math.max(top, value), Number.NEGATIVE_INFINITY) -
    recent.reduce((bottom, value) => Math.min(bottom, value), Number.POSITIVE_INFINITY);
  if (spread === 0) return "flat";
  const tail = points.slice(-5);
  const delta = (tail.at(-1)?.value ?? 0) - (tail[0]?.value ?? 0);
  if (delta > spread * 0.12) return "up";
  if (delta < -spread * 0.12) return "down";
  return "flat";
}

export { approach, candleAt, candlesBetween, closesOf, momentumOf, pointsBetween, settle, valueAt };
