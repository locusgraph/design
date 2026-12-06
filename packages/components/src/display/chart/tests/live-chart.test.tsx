import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LiveChart } from "../live-chart/live-chart";
import { LiveChartSeriesToggle, LiveChartWindows } from "../live-chart/live-chart-controls";
import { cubicBezier } from "../live-chart/math/ease";
import { paddedRange, timeStep, valueStep } from "../live-chart/math/scale";
import { candleAt, momentumOf, valueAt } from "../live-chart/math/series";

const rising = [0, 1, 2, 3, 4, 5, 6, 7].map((value, index) => ({ time: index, value }));

describe("live chart math", () => {
  it("reads a value between two points", () => {
    expect(valueAt(rising, 2.5)).toBe(2.5);
    expect(valueAt(rising, -4)).toBe(0);
    expect(valueAt(rising, 40)).toBe(7);
    expect(valueAt([], 1)).toBeNull();
  });

  it("reads which way the line is heading", () => {
    expect(momentumOf(rising)).toBe("up");
    expect(
      momentumOf([...rising].reverse().map((point, index) => ({ ...point, time: index })))
    ).toBe("down");
    expect(momentumOf(rising.map((point) => ({ ...point, value: 3 })))).toBe("flat");
    expect(momentumOf(rising.slice(0, 3))).toBe("flat");
  });

  it("pads the range and widens a flat one", () => {
    expect(paddedRange([10, 20], false)).toEqual({ min: 8.8, max: 21.2 });
    const flat = paddedRange([5, 5], false);
    expect(flat && flat.max - flat.min).toBeCloseTo(0.4);
    expect(paddedRange([], false)).toBeNull();
  });

  it("keeps time and value steps readable", () => {
    expect(timeStep(30, 20)).toBe(5);
    expect(timeStep(30, 2)).toBeGreaterThan(5);
    expect(valueStep(100, 2, 36, 0)).toBe(20);
    expect(valueStep(100, 2, 36, 25)).toBe(25);
  });

  it("finds the candle under a time", () => {
    const candles = [{ time: 0, open: 1, high: 2, low: 0, close: 1.5 }];
    expect(candleAt(candles, 5, 3)).toBe(candles[0]);
    expect(candleAt(candles, 5, 6)).toBeNull();
  });

  it("eases along the locus in-out curve", () => {
    const ease = cubicBezier(0.77, 0, 0.175, 1);
    expect(ease(0)).toBe(0);
    expect(ease(1)).toBe(1);
    expect(ease(0.5)).toBeCloseTo(0.596, 3);
    expect(ease(0.2)).toBeLessThan(0.1);
  });
});

describe("LiveChart", () => {
  it("renders a labelled figure with its state", () => {
    const html = renderToStaticMarkup(
      <LiveChart aria-label="Latency" data={rising} value={7} paused />
    );
    expect(html).toContain('data-slot="live-chart"');
    expect(html).toContain('role="figure"');
    expect(html).toContain('aria-label="Latency"');
    expect(html).toContain('data-state="paused"');
    expect(html).toContain("<canvas");
  });

  it("announces loading", () => {
    const html = renderToStaticMarkup(<LiveChart aria-label="Latency" loading />);
    expect(html).toContain('data-state="loading"');
    expect(html).toContain("Loading");
  });
});

describe("LiveChart controls", () => {
  it("marks the chosen window", () => {
    const html = renderToStaticMarkup(
      <LiveChartWindows
        windows={[
          { label: "30s", seconds: 30 },
          { label: "1m", seconds: 60 },
        ]}
        value={60}
      />
    );
    expect(html).toContain("30s");
    expect(html).toMatch(/aria-checked="true"[^>]*>1m|data-state="on"[^>]*>1m/);
  });

  it("presses the series that are shown", () => {
    const html = renderToStaticMarkup(
      <LiveChartSeriesToggle
        series={[
          { id: "a", label: "Planner" },
          { id: "b", label: "Coder" },
        ]}
        hidden={["b"]}
      />
    );
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('aria-pressed="false"');
    expect(html).toContain("Coder");
  });
});
