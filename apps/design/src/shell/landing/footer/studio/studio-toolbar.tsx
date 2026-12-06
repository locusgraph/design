import {
  Check as CheckIcon,
  DownloadSimple as DownloadIcon,
  ArrowCounterClockwise as UndoIcon,
} from "@phosphor-icons/react/ssr";
import { useEffect, useRef, useState } from "react";
import type { StrokeColor } from "./stroke-draw";

type Swatch = { name: string; color: StrokeColor };

export const swatches: Swatch[] = [
  { name: "Vermilion", color: { paint: "#ff6b3d", accent: "#ffc2a6" } },
  { name: "Gold", color: { paint: "#f3b26b", accent: "#fff0d4" } },
  { name: "Sea", color: { paint: "#3ecf9a", accent: "#c4f2df" } },
  { name: "Sky", color: { paint: "#4c9bff", accent: "#c7e1ff" } },
  { name: "Violet", color: { paint: "#9b8cff", accent: "#e2dcff" } },
  { name: "Chalk", color: { paint: "#eeeeec", accent: "#9c9b96" } },
];

type StudioToolbarProps = {
  swatch: Swatch;
  onSwatch: (swatch: Swatch) => void;
  count: number;
  onUndo: () => void;
  onClear: () => void;
  onSave: () => Promise<boolean>;
};

function useSaved() {
  const [saved, setSaved] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const flash = () => {
    setSaved(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSaved(false), 2000);
  };
  return { saved, flash };
}

const quietAction =
  "studio-action flex items-center gap-1.5 rounded-pill px-2.5 py-1.5 text-xs text-muted-foreground locus-focus-ring disabled:opacity-35";

export function StudioToolbar(props: StudioToolbarProps) {
  const { saved, flash } = useSaved();
  const empty = props.count === 0;
  const save = async () => {
    if (await props.onSave()) flash();
  };
  return (
    <div data-studio-toolbar className="flex flex-wrap items-center justify-between gap-4">
      <div role="group" aria-label="Paint colour" className="flex items-center gap-1.5">
        {swatches.map((swatch) => (
          <button
            key={swatch.name}
            type="button"
            title={swatch.name}
            aria-label={swatch.name}
            aria-pressed={swatch.name === props.swatch.name}
            onClick={() => props.onSwatch(swatch)}
            className="studio-swatch size-5 rounded-pill locus-focus-ring"
            style={{ backgroundColor: swatch.color.paint }}
          />
        ))}
        <span className="ml-3 font-mono text-[0.6875rem] text-faint">
          {empty ? "Press and drag anywhere to paint" : `${props.count} strokes`}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <button type="button" disabled={empty} onClick={props.onUndo} className={quietAction}>
          <UndoIcon weight="bold" aria-hidden className="size-3.5" />
          Undo
        </button>
        <button type="button" disabled={empty} onClick={props.onClear} className={quietAction}>
          Clear
        </button>
        <button
          type="button"
          disabled={empty}
          onClick={save}
          data-saved={saved || undefined}
          className="studio-save ml-2 flex h-9 items-center gap-2 rounded-pill bg-primary px-4 text-sm font-medium text-primary-foreground locus-focus-ring disabled:opacity-35"
        >
          <span className="studio-save-icon grid size-4">
            <DownloadIcon weight="bold" aria-hidden className="size-4" />
            <CheckIcon weight="bold" aria-hidden className="size-4" />
          </span>
          <span className="studio-save-label grid">
            <span aria-hidden={saved || undefined}>Save as cover</span>
            <span aria-hidden={!saved || undefined}>Saved as PNG</span>
          </span>
        </button>
        <span role="status" aria-live="polite" className="sr-only">
          {saved ? "Cover image saved." : ""}
        </span>
      </div>
    </div>
  );
}
