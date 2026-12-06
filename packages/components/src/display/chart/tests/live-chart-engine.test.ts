import { describe, expect, it } from "vitest";
import { createEngineState, type EngineConfig } from "../live-chart/engine/state";
import { stepPause } from "../live-chart/engine/steps";
import { paddedRange } from "../live-chart/math/scale";

function configAt(now: number, paused: boolean): EngineConfig {
  return {
    tracks: [],
    multi: false,
    mode: "line",
    candles: [],
    liveCandle: undefined,
    candleWidth: 1,
    windowSeconds: 30,
    grid: true,
    fill: true,
    scrub: true,
    pulse: true,
    tag: true,
    momentum: true,
    exaggerate: false,
    loading: false,
    paused,
    now,
    referenceLine: undefined,
    formatValue: String,
    formatTime: String,
    onHover: undefined,
  };
}

describe("live chart engine", () => {
  it("keeps a paused chart still after frames were skipped off screen", () => {
    const state = createEngineState(configAt(100, true));
    state.calm = true;
    const frozenAt = stepPause(state, configAt(100, true), 16);
    const afterMinute = stepPause(state, configAt(160, true), 100);
    expect(afterMinute).toBeCloseTo(frozenAt, 5);
  });

  it("finds the range of a feed too long to spread into Math.min", () => {
    const values = Array.from({ length: 200_000 }, (_, index) => index % 1000);
    expect(paddedRange(values, true)).toEqual({ min: -9.99, max: 1008.99 });
  });
});
