import { describe, expect, it } from "vitest";
import { readShellSettings } from "../src/url-state";

describe("readShellSettings", () => {
  it("defaults to dark, desktop and surface", () => {
    expect(readShellSettings(new URLSearchParams())).toEqual({
      theme: "dark",
      viewport: "desktop",
      background: "surface",
    });
  });

  it("falls back to the system theme when the url names none", () => {
    expect(readShellSettings(new URLSearchParams(), "light").theme).toBe("light");
    expect(readShellSettings(new URLSearchParams("theme=dark"), "light").theme).toBe("dark");
  });

  it("reads known values and ignores unknown ones", () => {
    const params = new URLSearchParams("theme=dark&viewport=mobile&background=neon");
    expect(readShellSettings(params)).toEqual({
      theme: "dark",
      viewport: "mobile",
      background: "surface",
    });
  });
});
