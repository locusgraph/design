import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { NotificationList } from "../notification-list";

const at = new Date("2026-12-04T23:30:00Z");

describe("time text on the server", () => {
  it("leaves relative times and day groups for the browser to fill in", () => {
    const html = renderToString(
      <NotificationList items={[{ id: "a", category: "needs", title: "Review", at }]} />
    );
    expect(html).toMatch(/<time[^>]*><\/time>/);
    expect(html).not.toContain("Today");
  });
});
