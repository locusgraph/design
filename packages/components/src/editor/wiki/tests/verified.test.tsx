import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { WikiPageVerified } from "../page/wiki-page-properties";

describe("WikiPageVerified on the server", () => {
  it("writes the date in UTC so the browser hydrates the same text", () => {
    const html = renderToString(<WikiPageVerified date={new Date("2026-12-04T23:30:00Z")} />);
    expect(html).toContain("Dec 4, 2026");
  });
});
