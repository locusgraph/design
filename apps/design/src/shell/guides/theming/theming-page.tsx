import "./theme-lab.css";
import { setParams, useLocation } from "../../../url-state";
import { ThemeCanvas } from "./canvas/theme-canvas";
import { ThemeControls } from "./controls/theme-controls";
import { dtcgTokens } from "./docs/dtcg-tokens";
import { ThemeDocsPanel } from "./docs/theme-docs-panel";
import { themePrompt } from "./docs/theme-prompt";
import {
  pickOtherPreset,
  presetForBrand,
  resolveTheme,
  type ThemeMode,
  themeCss,
  themeStyle,
} from "./theme-presets";
import { readThemeSettings, type ThemeSettings, themeSettingsParams } from "./theme-settings";

function saveSettings(settings: ThemeSettings) {
  setParams(themeSettingsParams(settings));
}

export function ThemingPage({ mode }: { mode: ThemeMode }) {
  const { params } = useLocation();
  const settings = readThemeSettings(params);
  const preset = presetForBrand(settings.brand);
  const light = resolveTheme(preset, "light", settings.ring);
  const dark = resolveTheme(preset, "dark", settings.ring);
  const current = mode === "dark" ? dark : light;
  return (
    <div className="flex flex-col gap-px p-px lg:-mb-12 lg:grid lg:h-[calc(100svh-var(--locus-docs-header-height)-3.5rem)] lg:grid-cols-[16rem_minmax(0,1fr)_21rem] lg:items-stretch">
      <div className="bg-surface ring-1 ring-border lg:min-h-0 lg:overflow-y-auto">
        <ThemeControls
          mode={mode}
          settings={settings}
          theme={current}
          onChange={saveSettings}
          onShuffle={() => saveSettings({ ...settings, brand: pickOtherPreset(settings.brand).id })}
        />
      </div>
      <ThemeCanvas style={themeStyle(current, settings.radius)} contrast={settings.contrast} />
      <div className="lg:min-h-0">
        <ThemeDocsPanel
          css={themeCss(preset, settings.ring, settings.contrast, settings.radius)}
          tokensJson={dtcgTokens(current)}
          mode={mode}
          prompt={themePrompt(light, dark, preset.name, settings.radius)}
          light={light}
          dark={dark}
        />
      </div>
    </div>
  );
}
