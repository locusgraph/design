import type * as React from "react";
import { useRef, useState } from "react";
import { PaintWordmark } from "./paint-wordmark";
import { BrushCursor } from "./studio/brush-cursor";
import { StudioToolbar, swatches } from "./studio/studio-toolbar";
import { useStudio } from "./studio/use-studio";

export function PaintStudio({ children }: { children: React.ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [swatch, setSwatch] = useState(swatches[0]!);
  const studio = useStudio(canvas, swatch.color);
  return (
    <footer data-slot="paint-studio" className="paint-studio landing-full-rule relative isolate">
      <canvas
        ref={canvas}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 size-full"
      />
      <div className="relative z-10">
        {children}
        <div className="flex flex-col gap-8 px-6 pt-8 pb-10 sm:px-10">
          <StudioToolbar
            swatch={swatch}
            onSwatch={setSwatch}
            count={studio.count}
            onUndo={studio.undo}
            onClear={studio.clear}
            onSave={studio.save}
          />
          <PaintWordmark />
        </div>
      </div>
      <BrushCursor color={swatch.color} />
    </footer>
  );
}
