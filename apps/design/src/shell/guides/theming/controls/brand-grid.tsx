import { cn } from "@locusgraph/components";
import { Check as CheckIcon } from "@phosphor-icons/react/ssr";
import { selectRadioWithArrowKeys } from "../../../radio-arrow-keys";
import { presetForBrand, type ThemeMode, type ThemePreset, themePresets } from "../theme-presets";
import { brandName } from "../theme-settings";
import { CustomColor } from "./custom-color";

type BrandGridProps = {
  mode: ThemeMode;
  value: string;
  onValueChange: (id: string) => void;
};

function BrandSwatch({
  preset,
  mode,
  selected,
  focusable,
  onSelect,
}: {
  preset: ThemePreset;
  mode: ThemeMode;
  selected: boolean;
  focusable: boolean;
  onSelect: () => void;
}) {
  const colors = preset[mode];
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={preset.name}
      title={preset.name}
      tabIndex={focusable ? 0 : -1}
      onClick={onSelect}
      className={cn(
        "flex aspect-square items-center justify-center rounded-pill outline-offset-2 ring-1 ring-border ring-inset hover:outline-2 hover:outline-foreground/25 focus-visible:outline-2 focus-visible:outline-ring",
        selected && "outline-2 outline-foreground hover:outline-foreground"
      )}
      style={{ background: colors.primary, color: colors.primaryInk }}
    >
      {selected && <CheckIcon weight="bold" className="size-4" aria-hidden="true" />}
    </button>
  );
}

export function BrandGrid({ mode, value, onValueChange }: BrandGridProps) {
  const presetIds = themePresets.map((preset) => preset.id);
  const isCustom = value.startsWith("#");
  return (
    <div className="flex flex-col gap-3 px-4 py-3">
      <div className="flex items-baseline justify-between">
        <span className="locus-eyebrow">Brand</span>
        <span className="font-mono text-xs font-medium">{brandName(value)}</span>
      </div>
      <div
        role="radiogroup"
        aria-label="Brand color"
        onKeyDown={selectRadioWithArrowKeys(
          presetIds,
          isCustom ? presetIds[0] : value,
          onValueChange
        )}
        className="grid grid-cols-6 gap-2"
      >
        {themePresets.map((preset) => (
          <BrandSwatch
            key={preset.id}
            preset={preset}
            mode={mode}
            selected={preset.id === value}
            focusable={preset.id === value || (isCustom && preset === themePresets[0])}
            onSelect={() => onValueChange(preset.id)}
          />
        ))}
      </div>
      <CustomColor
        color={presetForBrand(value)[mode].primary}
        selected={isCustom}
        onColorChange={onValueChange}
      />
    </div>
  );
}
