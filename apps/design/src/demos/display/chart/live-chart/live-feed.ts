import type { LiveCandle, LivePoint } from "@locusgraph/components";
import { useEffect, useState } from "react";

type FeedOptions = {
  start: number;
  step: number;
  every?: number;
  history?: number;
  floor?: number;
};

type Feed = { data: LivePoint[]; value: number };

const keepPoints = 1800;

function nextValue(previous: number, { start, step, floor = 0 }: FeedOptions) {
  const pull = ((start - previous) / step) * 0.04;
  const drift = (Math.random() - 0.5 + pull) * step;
  const spike = Math.random() < 0.04 ? (Math.random() - 0.5) * step * 6 : 0;
  return Math.max(floor, previous + drift + spike);
}

function backfill(options: FeedOptions): LivePoint[] {
  const every = (options.every ?? 500) / 1000;
  const count = Math.round((options.history ?? 120) / every);
  const now = Date.now() / 1000;
  const points: LivePoint[] = [];
  let value = options.start;
  for (let index = count; index > 0; index--) {
    value = nextValue(value, options);
    points.push({ time: now - index * every, value });
  }
  return points;
}

function useLiveFeed(options: FeedOptions, running = true): Feed {
  const [data, setData] = useState<LivePoint[]>(() => backfill(options));
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setData((points) => {
        const value = nextValue(points.at(-1)?.value ?? options.start, options);
        return [...points.slice(-keepPoints), { time: Date.now() / 1000, value }];
      });
    }, options.every ?? 500);
    return () => window.clearInterval(timer);
  }, [running, options]);
  return { data, value: data.at(-1)?.value ?? options.start };
}

function toCandles(points: LivePoint[], width: number) {
  const buckets = new Map<number, LiveCandle>();
  for (const point of points) {
    const time = Math.floor(point.time / width) * width;
    const candle = buckets.get(time);
    if (!candle) {
      buckets.set(time, {
        time,
        open: point.value,
        high: point.value,
        low: point.value,
        close: point.value,
      });
      continue;
    }
    candle.high = Math.max(candle.high, point.value);
    candle.low = Math.min(candle.low, point.value);
    candle.close = point.value;
  }
  const candles = [...buckets.values()];
  const live = candles.pop();
  return { candles, live };
}

export type { FeedOptions };
export { toCandles, useLiveFeed };
