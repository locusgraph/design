import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CellTreemap } from "../cell-treemap/cell-treemap";
import { squarify } from "../cell-treemap/treemap-layout";

const items = [
  { id: "free", label: "Free", value: 200, free: true },
  { id: "photos", label: "Photos", value: 70, lit: 0.3 },
  { id: "apps", label: "Apps", value: 30 },
  { id: "empty", label: "Empty", value: 0 },
];

describe("squarify", () => {
  it("fills the area exactly with one rect per value", () => {
    const rects = squarify([6, 6, 4, 3, 2, 2, 1], 600, 400);
    const area = rects.reduce((sum, rect) => sum + rect.width * rect.height, 0);
    expect(rects).toHaveLength(7);
    expect(area).toBeCloseTo(240000);
  });
});

describe("CellTreemap", () => {
  it("renders free space as an image and other items as toggle tiles", () => {
    const html = renderToStaticMarkup(<CellTreemap items={items} />);
    expect(html).toContain('role="img" aria-label="Free, 200"');
    expect(html).toContain('aria-label="Photos, 70"');
    expect(html).toContain('aria-pressed="false"');
    expect(html).not.toContain("Empty");
  });

  it("marks picked tiles and quiets the rest", () => {
    const html = renderToStaticMarkup(
      <CellTreemap
        items={items}
        defaultSelected={["photos"]}
        formatValue={(value) => `${value} GB`}
      />
    );
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('aria-label="Photos, 70 GB"');
    expect(html).toMatch(/aria-label="Apps, 30 GB"[^>]*opacity-40/);
  });
});
