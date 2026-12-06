import type { LiveWindow } from "@locusgraph/components";
import type { FeedOptions } from "./live-feed";

export const latencyFeed: FeedOptions = { start: 320, step: 14, every: 500, floor: 80 };

export const costFeed: FeedOptions = {
  start: 0.42,
  step: 0.006,
  every: 250,
  history: 600,
  floor: 0.05,
};

export const modelFeeds: [FeedOptions, FeedOptions, FeedOptions] = [
  { start: 92, step: 3, every: 600, floor: 10 },
  { start: 64, step: 2.4, every: 600, floor: 10 },
  { start: 41, step: 2, every: 600, floor: 10 },
];

export const models = [
  { id: "planner", label: "Planner", color: "var(--locus-chart-1)" },
  { id: "coder", label: "Coder", color: "var(--locus-chart-2)" },
  { id: "reviewer", label: "Reviewer", color: "var(--locus-chart-3)" },
];

export const latencyWindows: LiveWindow[] = [
  { label: "15s", seconds: 15 },
  { label: "30s", seconds: 30 },
  { label: "1m", seconds: 60 },
  { label: "2m", seconds: 120 },
];

export const candleWindows: LiveWindow[] = [
  { label: "1m", seconds: 60 },
  { label: "2m", seconds: 120 },
  { label: "5m", seconds: 300 },
];

export function ms(value: number) {
  return `${Math.round(value)} ms`;
}

export function usd(value: number) {
  return `$${value.toFixed(3)}`;
}

export function perSecond(value: number) {
  return `${value.toFixed(1)}/s`;
}
