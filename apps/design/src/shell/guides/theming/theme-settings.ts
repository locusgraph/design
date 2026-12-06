import {
  type ContrastMode,
  findThemePreset,
  neutralPreset,
  type RadiusMode,
  type RingMode,
  themePresets,
} from "./theme-presets";

export type ThemeSettings = {
  brand: string;
  ring: RingMode;
  contrast: ContrastMode;
  radius: RadiusMode;
};

export const defaultThemeSettings: ThemeSettings = {
  brand: neutralPreset.id,
  ring: "blue",
  contrast: "standard",
  radius: "square",
};

const rings: readonly RingMode[] = ["blue", "brand"];
const contrasts: readonly ContrastMode[] = ["standard", "high"];
const radii: readonly RadiusMode[] = ["square", "soft", "round"];

export function normalizeHex(value: string) {
  const digits = value.trim().toLowerCase().replace(/^#/, "");
  const full = /^[0-9a-f]{3}$/.test(digits)
    ? digits.replace(/./g, (digit) => digit + digit)
    : digits;
  return /^[0-9a-f]{6}$/.test(full) ? `#${full}` : undefined;
}

function readBrand(value: string | null) {
  if (!value) return defaultThemeSettings.brand;
  if (themePresets.some((preset) => preset.id === value)) return value;
  return normalizeHex(value) ?? defaultThemeSettings.brand;
}

function pick<Value extends string>(
  value: string | null,
  options: readonly Value[],
  fallback: Value
) {
  return options.find((option) => option === value) ?? fallback;
}

export function readThemeSettings(params: URLSearchParams): ThemeSettings {
  return {
    brand: readBrand(params.get("brand")),
    ring: pick(params.get("ring"), rings, defaultThemeSettings.ring),
    contrast: pick(params.get("contrast"), contrasts, defaultThemeSettings.contrast),
    radius: pick(params.get("radius"), radii, defaultThemeSettings.radius),
  };
}

function unlessDefault<Key extends keyof ThemeSettings>(settings: ThemeSettings, key: Key) {
  return settings[key] === defaultThemeSettings[key] ? null : settings[key];
}

export function themeSettingsParams(settings: ThemeSettings) {
  return {
    brand: unlessDefault(settings, "brand")?.replace(/^#/, "") ?? null,
    ring: unlessDefault(settings, "ring"),
    contrast: unlessDefault(settings, "contrast"),
    radius: unlessDefault(settings, "radius"),
  };
}

export function isDefaultThemeSettings(settings: ThemeSettings) {
  return Object.values(themeSettingsParams(settings)).every((value) => value === null);
}

export function brandName(brand: string) {
  return brand.startsWith("#") ? brand : findThemePreset(brand).name;
}
