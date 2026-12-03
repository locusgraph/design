import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { StatusPill } from "../status-pill/status-pill";

describe("StatusPill", () => {
  it("shows its label and status", () => {
    const html = renderToStaticMarkup(<StatusPill status="done" label="Synced" />);
    expect(html).toContain('data-status="done"');
    expect(html).toContain("Synced");
    expect(html).not.toContain("bg-good-fill");
  });

  it("marks failure with red text, not a red fill", () => {
    const html = renderToStaticMarkup(<StatusPill status="error" label="Sync failed" />);
    expect(html).toContain("text-destructive");
    expect(html).not.toContain("bg-destructive");
  });

  it("disables the press and marks itself busy while working", () => {
    const html = renderToStaticMarkup(<StatusPill status="working" label="Syncing" />);
    expect(html).toContain('aria-busy="true"');
    expect(html).toContain("disabled");
  });

  it("renders an action beside the pill", () => {
    const html = renderToStaticMarkup(
      <StatusPill status="error" label="Failed" action={<button type="button">Retry</button>} />
    );
    expect(html).toContain('data-slot="status-pill-action"');
    expect(html).toContain("Retry");
  });
});
