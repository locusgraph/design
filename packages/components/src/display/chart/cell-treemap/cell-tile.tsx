"use client";

import { Check as CheckIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { useState } from "react";
import { cn } from "../../../cn";
import { RollingText } from "../../../motion/rolling-text";
import { CellField } from "./cell-field";
import type { TreemapRect } from "./treemap-layout";

type CellTreemapItem = {
  id: string;
  label: string;
  value: number;
  lit?: number;
  color?: string;
  icon?: React.ReactNode;
  free?: boolean;
};

type CellTileProps = {
  item: CellTreemapItem;
  rect: TreemapRect;
  bounds: { width: number; height: number };
  color: string;
  seed: number;
  valueText: string;
  selected: boolean;
  quiet: boolean;
  revealKey?: string | number;
  onPick: (id: string, additive: boolean) => void;
  onActive: (id: string | null) => void;
};

const labelReserve = { width: 112, height: 40 };

const tileMotion =
  "[transition:left_380ms_var(--ease-locus-drawer),top_380ms_var(--ease-locus-drawer),width_380ms_var(--ease-locus-drawer),height_380ms_var(--ease-locus-drawer),opacity_150ms_ease,scale_160ms_var(--ease-locus-out)] motion-reduce:[transition:opacity_150ms_ease]";

function percent(part: number, whole: number) {
  return whole > 0 ? `${(part / whole) * 100}%` : "0%";
}

function CellTile({
  item,
  rect,
  bounds,
  color,
  seed,
  valueText,
  selected,
  quiet,
  revealKey,
  onPick,
  onActive,
}: CellTileProps) {
  const [shown, setShown] = useState({ value: item.value, direction: 1 });
  if (shown.value !== item.value) {
    setShown({ value: item.value, direction: item.value > shown.value ? 1 : -1 });
  }
  const roomy = rect.width >= 84 && rect.height >= 44;
  const position: React.CSSProperties = {
    left: `calc(${percent(rect.x, bounds.width)} + 1px)`,
    top: `calc(${percent(rect.y, bounds.height)} + 1px)`,
    width: `calc(${percent(rect.width, bounds.width)} - 2px)`,
    height: `calc(${percent(rect.height, bounds.height)} - 2px)`,
    color: item.free ? undefined : color,
  };
  const hover = {
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType === "mouse") onActive(item.id);
    },
    onPointerLeave: () => onActive(null),
    onFocus: () => onActive(item.id),
    onBlur: () => onActive(null),
  };
  const face = (
    <>
      <CellField
        lit={item.free ? 0 : (item.lit ?? 0.5)}
        seed={seed}
        twinkle={item.free}
        revealKey={revealKey}
        reserve={roomy ? labelReserve : undefined}
      />
      {roomy ? (
        <span className="pointer-events-none absolute top-1.5 left-2 flex max-w-[calc(100%-2rem)] flex-col items-start gap-0.5 text-left">
          <span className="flex max-w-full items-center gap-1 font-heading text-xs font-medium text-foreground [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-current">
            {item.icon}
            <span className="truncate">{item.label}</span>
          </span>
          <span className="font-mono text-2xs text-muted-foreground">
            <RollingText text={valueText} direction={shown.direction} />
          </span>
        </span>
      ) : null}
    </>
  );

  if (item.free) {
    return (
      <div
        role="img"
        aria-label={`${item.label}, ${valueText}`}
        data-slot="cell-treemap-free"
        className={cn(
          "absolute overflow-clip rounded-xs border border-dashed border-border text-muted-foreground",
          tileMotion,
          quiet && "opacity-50"
        )}
        style={position}
        {...hover}
      >
        {face}
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`${item.label}, ${valueText}`}
      data-slot="cell-treemap-tile"
      data-selected={selected || undefined}
      onClick={(event) => onPick(item.id, event.shiftKey || event.metaKey || event.ctrlKey)}
      className={cn(
        "absolute cursor-pointer overflow-clip rounded-xs bg-current/8 ring-1 ring-current/25 ring-inset outline-none locus-focus-ring-inset active:scale-[0.97] motion-reduce:active:scale-100",
        tileMotion,
        selected && "ring-2 ring-foreground",
        quiet && "opacity-40"
      )}
      style={position}
      {...hover}
    >
      {face}
      {selected ? (
        <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-pill bg-foreground text-background transition-[scale,opacity,filter] duration-200 ease-(--ease-locus-out) starting:scale-50 starting:opacity-0 starting:blur-[4px] motion-reduce:starting:scale-100 motion-reduce:starting:blur-none">
          <CheckIcon weight="bold" aria-hidden className="size-2.5" />
        </span>
      ) : null}
    </button>
  );
}

export { CellTile, type CellTreemapItem };
