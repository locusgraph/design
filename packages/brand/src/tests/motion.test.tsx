import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LocusGraphMotion } from "../index";
import { CROSS, CROSS_RANK, TICK, TICK_RANK } from "../motion/geometry/mark-endings";
import {
  BURST,
  COUNT,
  HALO,
  MARK,
  POINT,
  type Ray,
  rayPath,
} from "../motion/geometry/mark-formations";
import { markArrival, markStill, markTarget } from "../motion/mark-states";

function innerEnd(ray: Ray) {
  return {
    x: Math.cos(ray.pa) * ray.pr - (Math.cos(ray.a) * ray.l) / 2,
    y: Math.sin(ray.pa) * ray.pr - (Math.sin(ray.a) * ray.l) / 2,
  };
}

describe("LocusGraphMotion", () => {
  it("draws one path per ray of the mark, in the text colour", () => {
    const html = renderToStaticMarkup(<LocusGraphMotion />);
    expect(COUNT).toBe(41);
    expect(html.match(/<path /g)).toHaveLength(COUNT);
    expect(html).toContain('fill="currentColor"');
    expect(html).toContain('data-state="idle"');
    expect(html).toContain('aria-hidden="true"');
  });

  it("is an image with a name only when given a label", () => {
    const html = renderToStaticMarkup(<LocusGraphMotion state="processing" label="Working" />);
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Working"');
    expect(html).not.toContain("aria-hidden");
  });

  it("starts the intro from a single point", () => {
    const html = renderToStaticMarkup(<LocusGraphMotion state="intro" />);
    expect(html).toContain(`d="${rayPath(POINT[0]!)}"`);
  });
});

describe("mark states", () => {
  it("gives every formation a full set of finite rays", () => {
    for (const formation of [MARK, POINT, BURST, HALO, TICK, CROSS]) {
      expect(formation).toHaveLength(COUNT);
      for (const ray of formation) expect(Object.values(ray).every(Number.isFinite)).toBe(true);
    }
  });

  it("rests at full strength when idle, before the first sweep", () => {
    expect(rayPath(markTarget("idle", 3, 500))).toBe(rayPath(MARK[3]!));
    expect(markTarget("idle", 3, 500).o).toBe(1);
  });

  it("keeps the mark's shape while processing and sweeps a beam of light round it", () => {
    const brightness = MARK.map((_, index) => markTarget("processing", index, 900).o);
    expect(Math.min(...brightness)).toBeLessThan(0.4);
    expect(Math.max(...brightness)).toBeGreaterThan(0.85);
    const start = innerEnd(MARK[7]!);
    const now = innerEnd(markTarget("processing", 7, 900));
    expect(now.x).toBeCloseTo(start.x, 6);
    expect(now.y).toBeCloseTo(start.y, 6);
  });

  it("keeps loading, thinking and syncing moving over time", () => {
    for (const state of ["loading", "processing", "thinking", "syncing"] as const) {
      const later = markTarget(state, 5, 1300);
      expect(Object.values(later).every(Number.isFinite)).toBe(true);
      expect(later).not.toEqual(markTarget(state, 5, 300));
    }
  });

  it("draws the tick and the cross in order and holds them as still frames", () => {
    expect(Math.min(...TICK_RANK)).toBe(0);
    expect(Math.max(...TICK_RANK)).toBe(1);
    expect(new Set(CROSS_RANK).size).toBe(COUNT);
    const first = TICK_RANK.indexOf(0);
    const last = TICK_RANK.indexOf(1);
    expect(markArrival("success", first).delay).toBeLessThan(markArrival("success", last).delay);
    expect(markStill("success")).toBe(TICK);
    expect(markStill("error")).toBe(CROSS);
    expect(markStill("thinking")).toBe(HALO);
    expect(markStill("syncing")).toBe(BURST);
  });

  it("under reduced motion, holds still frames and only breathes while processing", () => {
    expect(rayPath(markTarget("thinking", 4, 900, true))).toBe(rayPath(HALO[4]!));
    expect(rayPath(markTarget("processing", 4, 1100, true))).toBe(rayPath(MARK[4]!));
    expect(markTarget("processing", 4, 1100, true).o).not.toBeCloseTo(
      markTarget("processing", 4, 0, true).o,
      3
    );
    expect(markArrival("success", 3, true).duration).toBe(0);
  });
});
