import { Button } from "@locusgraph/components";
import {
  Check as CheckIcon,
  Link as LinkIcon,
  Shuffle as ShuffleIcon,
} from "@phosphor-icons/react/ssr";
import { useEffect, useRef, useState } from "react";
import type {
  ContrastMode,
  RadiusMode,
  ResolvedTheme,
  RingMode,
  ThemeMode,
} from "../theme-presets";
import {
  defaultThemeSettings,
  isDefaultThemeSettings,
  type ThemeSettings,
} from "../theme-settings";
import { BrandGrid } from "./brand-grid";
import { SegmentedRow } from "./segmented-row";
import { TokenValues } from "./token-values";

const ringOptions: { value: RingMode; label: string }[] = [
  { value: "blue", label: "Blue" },
  { value: "brand", label: "Brand" },
];

const contrastOptions: { value: ContrastMode; label: string }[] = [
  { value: "standard", label: "Standard" },
  { value: "high", label: "High" },
];

const radiusOptions: { value: RadiusMode; label: string }[] = [
  { value: "square", label: "Square" },
  { value: "soft", label: "Soft" },
  { value: "round", label: "Round" },
];

type ThemeControlsProps = {
  mode: ThemeMode;
  settings: ThemeSettings;
  theme: ResolvedTheme;
  onChange: (settings: ThemeSettings) => void;
  onShuffle: () => void;
};

function useCopiedLink() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return { copied, copy };
}

export function ThemeControls({ mode, settings, theme, onChange, onShuffle }: ThemeControlsProps) {
  const { copied, copy } = useCopiedLink();
  return (
    <div className="flex flex-col bg-surface">
      <div className="flex flex-col gap-1 border-b bg-muted/35 px-4 py-3">
        <h1 className="text-lg font-semibold">Theming</h1>
        <p className="text-sm text-muted-foreground">
          One brand color. Everything else stays grey.
        </p>
      </div>
      <div className="divide-y">
        <BrandGrid
          mode={mode}
          value={settings.brand}
          onValueChange={(brand) => onChange({ ...settings, brand })}
        />
        <SegmentedRow
          label="Focus ring"
          value={settings.ring}
          options={ringOptions}
          onValueChange={(ring) => onChange({ ...settings, ring })}
        />
        <SegmentedRow
          label="Contrast"
          value={settings.contrast}
          options={contrastOptions}
          onValueChange={(contrast) => onChange({ ...settings, contrast })}
        />
        <SegmentedRow
          label="Radius"
          value={settings.radius}
          options={radiusOptions}
          onValueChange={(radius) => onChange({ ...settings, radius })}
        />
        <TokenValues theme={theme} />
      </div>
      <div className="flex gap-2 border-t bg-muted/70 p-3">
        <Button variant="outline" className="flex-1" onClick={onShuffle}>
          <ShuffleIcon weight="bold" aria-hidden />
          Shuffle
        </Button>
        <Button variant="outline" size="icon" onClick={copy} aria-label="Copy link to this theme">
          {copied ? (
            <CheckIcon weight="bold" aria-hidden className="text-good" />
          ) : (
            <LinkIcon weight="bold" aria-hidden />
          )}
        </Button>
        <Button
          variant="ghost"
          disabled={isDefaultThemeSettings(settings)}
          onClick={() => onChange(defaultThemeSettings)}
        >
          Reset
        </Button>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}
