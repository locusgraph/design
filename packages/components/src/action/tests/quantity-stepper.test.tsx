import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { QuantityStepper } from "../quantity-stepper/quantity-stepper";

describe("QuantityStepper", () => {
  it("starts closed with the add label and the unit price", () => {
    const html = renderToStaticMarkup(<QuantityStepper price={24} />);
    expect(html).toContain('data-state="closed"');
    expect(html).toContain("Add to bag");
    expect(html).toContain("$24");
  });

  it("opens with the count and a total when it has items", () => {
    const html = renderToStaticMarkup(<QuantityStepper price={24} defaultValue={3} />);
    expect(html).toContain('data-state="open"');
    expect(html).toContain("$72");
    expect(html).toContain('aria-label="Remove one"');
  });

  it("offers to remove all at one and disables add at the limit", () => {
    const html = renderToStaticMarkup(<QuantityStepper defaultValue={1} max={1} />);
    expect(html).toContain('aria-label="Remove all"');
    expect(html).toMatch(/aria-label="Add one"[^>]*disabled|disabled[^>]*aria-label="Add one"/);
  });

  it("leaves out checkout when asked", () => {
    const html = renderToStaticMarkup(<QuantityStepper defaultValue={2} showCheckout={false} />);
    expect(html).not.toContain("Checkout");
  });
});
