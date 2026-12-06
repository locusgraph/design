import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ChartChange, ChartHeader } from "../chart-header";

describe("ChartHeader", () => {
  it("shows the title, value and a rising change", () => {
    const html = renderToStaticMarkup(
      <ChartHeader title="Agent runs" value="334K" change={12.34} changeLabel="over 6M" />
    );
    expect(html).toContain("Agent runs");
    expect(html).toContain("334K");
    expect(html).toContain("+12.3%");
    expect(html).toContain('data-trend="up"');
    expect(html).toContain("over 6M");
  });

  it("leaves out what it is not given", () => {
    const html = renderToStaticMarkup(<ChartHeader title="Revenue" />);
    expect(html).not.toContain("chart-change");
    expect(html).toContain('data-slot="chart-header"');
  });
});

describe("ChartChange", () => {
  it("marks a fall with a minus sign and the down trend", () => {
    const html = renderToStaticMarkup(<ChartChange change={-4} />);
    expect(html).toContain("−4%");
    expect(html).toContain('data-trend="down"');
  });
});

describe("ChartChange rounding", () => {
  it("shows a change that rounds to zero as flat, with no arrow", () => {
    const html = renderToStaticMarkup(<ChartChange change={-0.03} />);
    expect(html).toContain(">0%");
    expect(html).toContain('data-trend="flat"');
    expect(html).not.toContain("<svg");
  });
});
