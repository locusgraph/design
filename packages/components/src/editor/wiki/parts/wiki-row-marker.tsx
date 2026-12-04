"use client";

import { CaretRight as CaretRightIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { cn } from "../../../cn";
import { Checkbox } from "../../../form/choice/checkbox";
import type { RowHandlers } from "../core/row-handlers";
import { bulletMarker, indentOf, listMarker } from "../model/blocks";
import type { WikiBlock } from "../model/types";
import { smallControl } from "../wiki-styles";

type WikiRowMarkerProps = {
  block: WikiBlock;
  handlers: RowHandlers;
  number?: number;
  readOnly?: boolean;
};

const keepCaret = (event: React.MouseEvent) => event.preventDefault();

const markerText = "min-w-6 shrink-0 pt-[3px] text-center select-none";

function WikiRowMarker({ block, handlers, number, readOnly }: WikiRowMarkerProps) {
  const indent = indentOf(block);
  switch (block.type) {
    case "bullet":
      return (
        <span aria-hidden className={cn(markerText, "text-[1.2em] leading-[calc(1.55em/1.2)]")}>
          {bulletMarker(indent)}
        </span>
      );
    case "numbered":
      return (
        <span aria-hidden className={cn(markerText, "pr-0.5 text-right tabular-nums")}>
          {listMarker(number ?? 1, indent)}.
        </span>
      );
    case "todo":
      return (
        <Checkbox
          checked={!!block.checked}
          disabled={readOnly}
          aria-label={block.checked ? "Mark not done" : "Mark done"}
          onMouseDown={keepCaret}
          onCheckedChange={() => handlers.toggleChecked(block)}
          className="mt-[0.35em] mr-[0.35em] ml-1"
        />
      );
    case "toggle":
      return (
        <button
          type="button"
          aria-expanded={!!block.open}
          aria-label={block.open ? "Collapse" : "Expand"}
          onMouseDown={keepCaret}
          onClick={() => handlers.toggleOpen(block)}
          className={cn(
            smallControl,
            "mt-px grid size-6 shrink-0 place-items-center text-foreground"
          )}
        >
          <CaretRightIcon
            weight="fill"
            aria-hidden
            className={cn(
              "size-3 transition-[rotate] duration-150 ease-(--ease-locus-out) motion-reduce:transition-none",
              block.open && "rotate-90"
            )}
          />
        </button>
      );
    case "callout":
      return (
        <button
          type="button"
          disabled={readOnly}
          aria-label="Change callout icon"
          onMouseDown={keepCaret}
          onClick={() => handlers.cycleEmoji(block)}
          className={cn(
            smallControl,
            "size-[1.6rem] shrink-0 text-[1.1em] leading-none text-foreground"
          )}
        >
          {block.emoji ?? "💡"}
        </button>
      );
    default:
      return null;
  }
}

export { WikiRowMarker };
