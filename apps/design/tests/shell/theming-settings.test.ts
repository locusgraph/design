import { describe, expect, it } from "vitest";
import { inkFor, presetForBrand, themeCss } from "../../src/shell/guides/theming/theme-presets";
import {
  defaultThemeSettings,
  isDefaultThemeSettings,
  normalizeHex,
  readThemeSettings,
  themeSettingsParams,
} from "../../src/shell/guides/theming/theme-settings";

describe("theme settings in the url", () => {
  it("defaults when the url names nothing", () => {
    expect(readThemeSettings(new URLSearchParams())).toEqual(defaultThemeSettings);
  });

  it("reads a preset, a custom hex and every option", () => {
    const params = new URLSearchParams("brand=0A7&ring=brand&contrast=high&radius=round");
    expect(readThemeSettings(params)).toEqual({
      brand: "#00aa77",
      ring: "brand",
      contrast: "high",
      radius: "round",
    });
    expect(readThemeSettings(new URLSearchParams("brand=violet")).brand).toBe("violet");
  });

  it("ignores values it does not know", () => {
    const params = new URLSearchParams("brand=nope&ring=red&radius=huge");
    expect(readThemeSettings(params)).toEqual(defaultThemeSettings);
  });

  it("writes only what differs from the default, without the hash", () => {
    const settings = { ...defaultThemeSettings, brand: "#ff5500", radius: "soft" as const };
    expect(themeSettingsParams(settings)).toEqual({
      brand: "ff5500",
      ring: null,
      contrast: null,
      radius: "soft",
    });
    expect(isDefaultThemeSettings(defaultThemeSettings)).toBe(true);
    expect(isDefaultThemeSettings(settings)).toBe(false);
  });

  it("normalizes hex input", () => {
    expect(normalizeHex(" #ABC ")).toBe("#aabbcc");
    expect(normalizeHex("12345")).toBeUndefined();
  });
});

describe("custom brand colors", () => {
  it("picks the ink with more contrast", () => {
    expect(inkFor("#ffd400")).toBe("#0a0a0a");
    expect(inkFor("#1f2a44")).toBe("#ffffff");
  });

  it("uses the hex for both modes and adds radius to the css", () => {
    const preset = presetForBrand("#ff5500");
    expect(preset.light.primary).toBe("#ff5500");
    expect(preset.dark.primary).toBe("#ff5500");
    expect(themeCss(preset, "blue", "standard", "soft")).toContain("--locus-radius: 0.375rem;");
    expect(themeCss(preset, "blue", "standard", "square")).not.toContain("--locus-radius");
  });
});
