import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { lookAt } from "../daylight";
import { WindowLight } from "../window-light";

describe("lookAt", () => {
  it("names the light through the day", () => {
    expect(lookAt(2 * 60).name).toBe("Night");
    expect(lookAt(6.5 * 60).name).toBe("Dawn");
    expect(lookAt(12.75 * 60).name).toBe("Midday");
    expect(lookAt(18.25 * 60).name).toBe("Golden hour");
    expect(lookAt(23 * 60).night).toBe(true);
  });

  it("moves the sun with the hours and follows the given sunset", () => {
    expect(lookAt(8 * 60).sweep).toBeLessThan(lookAt(16 * 60).sweep);
    expect(lookAt(20 * 60, 6, 21).night).toBe(false);
  });
});

describe("WindowLight", () => {
  it("renders its children and a clock that holds to play the day", () => {
    const html = renderToStaticMarkup(
      <WindowLight time={new Date(2026, 11, 4, 18, 15)}>
        <h2>Hello</h2>
      </WindowLight>
    );
    expect(html).toContain('data-phase="golden-hour"');
    expect(html).toContain("<h2>Hello</h2>");
    expect(html).toMatch(/aria-label="[^"]*Golden hour\. Hold to play the day"/);
  });

  it("can leave the clock out", () => {
    const html = renderToStaticMarkup(<WindowLight clock={false} />);
    expect(html).not.toContain("window-light-clock");
  });
});
