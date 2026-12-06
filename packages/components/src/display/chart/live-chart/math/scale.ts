type ValueRange = { min: number; max: number };

function paddedRange(values: number[], exaggerate: boolean): ValueRange | null {
  if (values.length === 0) return null;
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;
  for (const value of values) {
    if (value < min) min = value;
    if (value > max) max = value;
  }
  const spread = max - min;
  const floor = spread * (exaggerate ? 0.02 : 0.1) || (exaggerate ? 0.04 : 0.4);
  if (spread < floor) {
    const middle = (min + max) / 2;
    return { min: middle - floor / 2, max: middle + floor / 2 };
  }
  const margin = spread * (exaggerate ? 0.01 : 0.12);
  min -= margin;
  max += margin;
  return { min, max };
}

const timeSteps: [number, number][] = [
  [15, 2],
  [30, 5],
  [60, 10],
  [120, 15],
  [300, 30],
  [600, 60],
  [1800, 300],
  [3600, 600],
  [14400, 1800],
  [43200, 3600],
  [86400, 7200],
  [604800, 86400],
];

function timeStep(windowSeconds: number, pixelsPerSecond: number) {
  let step = timeSteps.find(([limit]) => windowSeconds <= limit)?.[1] ?? 604800;
  while (step * pixelsPerSecond < 64 && step < windowSeconds) step *= 2;
  return step;
}

const divisorCycles = [
  [2, 2.5, 2],
  [2, 2, 2.5],
  [2.5, 2, 2],
];

function valueStep(spread: number, pixelsPerUnit: number, minGap: number, previous: number) {
  if (previous > 0) {
    const gap = previous * pixelsPerUnit;
    if (gap >= minGap * 0.5 && gap <= minGap * 4) return previous;
  }
  let best = Number.POSITIVE_INFINITY;
  for (const cycle of divisorCycles) {
    let step = 10 ** Math.ceil(Math.log10(spread));
    let turn = 0;
    while ((step / (cycle[turn % 3] ?? 2)) * pixelsPerUnit >= minGap) {
      step /= cycle[turn % 3] ?? 2;
      turn++;
    }
    best = Math.min(best, step);
  }
  return Number.isFinite(best) ? best : spread / 5;
}

function isMultipleOf(value: number, step: number) {
  const ratio = value / step;
  return Math.abs(ratio - Math.round(ratio)) < 0.01;
}

export type { ValueRange };
export { isMultipleOf, paddedRange, timeStep, valueStep };
