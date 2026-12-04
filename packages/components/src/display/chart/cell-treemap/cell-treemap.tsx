"use client";

import type * as React from "react";
import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "../../../cn";
import { CellTile, type CellTreemapItem } from "./cell-tile";
import { seedOf, seriesColors, squarify } from "./treemap-layout";

type CellTreemapProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  items: CellTreemapItem[];
  formatValue?: (value: number) => string;
  selected?: string[];
  defaultSelected?: string[];
  onSelectedChange?: (ids: string[]) => void;
  onActiveChange?: (item: CellTreemapItem | null) => void;
  revealKey?: string | number;
};

function formatNumber(value: number) {
  return value.toLocaleString();
}

const fallbackBounds = { width: 640, height: 200 };

function useBounds() {
  const target = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState(fallbackBounds);
  useLayoutEffect(() => {
    const element = target.current;
    if (!element) return;
    const measure = () => {
      if (element.clientWidth > 0 && element.clientHeight > 0) {
        setBounds({ width: element.clientWidth, height: element.clientHeight });
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [target, bounds] as const;
}

function nextSelection(current: string[], id: string, additive: boolean) {
  const has = current.includes(id);
  if (additive) return has ? current.filter((each) => each !== id) : [...current, id];
  return has && current.length === 1 ? [] : [id];
}

function CellTreemap({
  items,
  formatValue = formatNumber,
  selected,
  defaultSelected = [],
  onSelectedChange,
  onActiveChange,
  revealKey,
  className,
  ...props
}: CellTreemapProps) {
  const [ownSelection, setOwnSelection] = useState(defaultSelected);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [container, bounds] = useBounds();
  const selection = selected ?? ownSelection;
  const shown = items
    .filter((item) => item.value > 0)
    .sort((first, second) => second.value - first.value);
  const rects = squarify(
    shown.map((item) => item.value),
    bounds.width,
    bounds.height
  );
  const colorOf = (item: CellTreemapItem) => {
    const index = items.filter((each) => !each.free).indexOf(item);
    return item.color ?? seriesColors[index % seriesColors.length] ?? "currentColor";
  };

  const choose = (ids: string[]) => {
    setOwnSelection(ids);
    onSelectedChange?.(ids);
  };
  const pick = (id: string, additive: boolean) => choose(nextSelection(selection, id, additive));
  const activate = (id: string | null) => {
    setActiveId(id);
    onActiveChange?.(items.find((item) => item.id === id) ?? null);
  };

  return (
    <div
      ref={container}
      role="group"
      data-slot="cell-treemap"
      onKeyDown={(event) => {
        if (event.key === "Escape" && selection.length > 0) choose([]);
      }}
      className={cn("relative h-48 w-full", className)}
      {...props}
    >
      {shown.map((item, index) => {
        const rect = rects[index];
        if (!rect) return null;
        const isSelected = selection.includes(item.id);
        const quiet = activeId
          ? activeId !== item.id
          : selection.length > 0 && !isSelected && !item.free;
        return (
          <CellTile
            key={item.id}
            item={item}
            rect={rect}
            bounds={bounds}
            color={colorOf(item)}
            seed={seedOf(item.id)}
            valueText={formatValue(item.value)}
            selected={isSelected}
            quiet={quiet}
            revealKey={revealKey}
            onPick={pick}
            onActive={activate}
          />
        );
      })}
    </div>
  );
}

export { CellTreemap, type CellTreemapItem, type CellTreemapProps };
