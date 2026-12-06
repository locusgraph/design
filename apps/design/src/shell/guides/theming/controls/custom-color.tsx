import { cn, Input } from "@locusgraph/components";
import { useId, useState } from "react";
import { normalizeHex } from "../theme-settings";

type CustomColorProps = {
  color: string;
  selected: boolean;
  onColorChange: (hex: string) => void;
};

export function CustomColor({ color, selected, onColorChange }: CustomColorProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const inputId = useId();
  const invalid = draft !== null && normalizeHex(draft) === undefined;
  const typeHex = (value: string) => {
    setDraft(value);
    const hex = normalizeHex(value);
    if (hex) onColorChange(hex);
  };
  return (
    <div className="flex items-center gap-2">
      <label
        className={cn(
          "relative flex size-8 shrink-0 cursor-pointer rounded-pill ring-1 ring-border ring-inset outline-offset-2 has-focus-visible:outline-2 has-focus-visible:outline-ring",
          selected && "outline-2 outline-foreground"
        )}
        style={{ background: color }}
      >
        <span className="sr-only">Pick a custom brand color</span>
        <input
          type="color"
          value={color}
          onChange={(event) => onColorChange(event.target.value)}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        />
      </label>
      <label htmlFor={inputId} className="sr-only">
        Custom brand color hex
      </label>
      <Input
        id={inputId}
        value={draft ?? color}
        onChange={(event) => typeHex(event.target.value)}
        onBlur={() => setDraft(null)}
        aria-invalid={invalid || undefined}
        spellCheck={false}
        autoComplete="off"
        maxLength={7}
        className="h-8 font-mono text-xs"
      />
    </div>
  );
}
