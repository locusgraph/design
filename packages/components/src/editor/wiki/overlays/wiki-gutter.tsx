"use client";

import {
  ArrowDown as ArrowDownIcon,
  ArrowUp as ArrowUpIcon,
  Copy as CopyIcon,
  DotsSixVertical as HandleIcon,
  Plus as PlusIcon,
  Trash as TrashIcon,
  ArrowsOutLineHorizontal as WideIcon,
} from "@phosphor-icons/react/ssr";
import * as React from "react";
import { cn } from "../../../cn";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuTrigger,
} from "../../../overlay/menu/dropdown-menu";
import {
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "../../../overlay/menu/dropdown-menu-item";
import type { RowHandlers } from "../core/row-handlers";
import { atomicTypes, wikiBlockKinds } from "../model/kinds";
import type { WikiBlock } from "../model/types";
import { smallControl } from "../wiki-styles";

type WikiGutterProps = { block: WikiBlock; handlers: RowHandlers; columns?: boolean };

const gutterOffset: Partial<Record<WikiBlock["type"], string>> = {
  h1: "top-[0.55em]",
  h2: "top-[0.4em]",
  h3: "top-[0.25em]",
};

const turnIntoKinds = wikiBlockKinds.filter((kind) => !atomicTypes.includes(kind.type));

function WikiGutter({ block, handlers, columns }: WikiGutterProps) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const handle = React.useRef<HTMLButtonElement>(null);
  return (
    <div
      contentEditable={false}
      className={cn(
        "absolute right-full flex gap-px pr-1 opacity-0 transition-opacity duration-150 ease-locus-out select-none pointer-coarse:hidden",
        "group-focus-within/row:opacity-60 has-data-[state=open]:opacity-100",
        `[@media(hover:hover)_and_(pointer:fine)]:group-hover/row:opacity-100`,
        gutterOffset[block.type] ?? "top-[0.2em]"
      )}
    >
      <button
        type="button"
        aria-label="Add a block below"
        onClick={() => handlers.addBelow(block)}
        className={cn(smallControl, "grid size-6 place-items-center")}
      >
        <PlusIcon weight="bold" aria-hidden className="size-3.5" />
      </button>
      <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
        <span className="relative">
          <button
            ref={handle}
            type="button"
            aria-label="Drag to move, click for options"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            data-state={menuOpen ? "open" : "closed"}
            draggable
            onClick={() => setMenuOpen(true)}
            onDragStart={(event) => handlers.dragStart(block, event)}
            onDragEnd={() => handlers.dragEnd()}
            className={cn(
              smallControl,
              "grid h-6 w-[1.1rem] cursor-grab place-items-center active:cursor-grabbing"
            )}
          >
            <HandleIcon weight="bold" aria-hidden className="size-3.5" />
          </button>
          <DropdownMenuTrigger
            tabIndex={-1}
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0"
          />
        </span>
        <DropdownMenuContent
          align="start"
          className="w-60"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            handle.current?.focus();
          }}
        >
          <DropdownMenuGroup>
            <DropdownMenuItem onSelect={() => handlers.remove(block)}>
              <TrashIcon weight="bold" aria-hidden />
              Delete
              <DropdownMenuShortcut>Del</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => handlers.duplicate(block)}>
              <CopyIcon weight="bold" aria-hidden />
              Duplicate
              <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => handlers.move(block, -1)}>
              <ArrowUpIcon weight="bold" aria-hidden />
              Move up
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => handlers.move(block, 1)}>
              <ArrowDownIcon weight="bold" aria-hidden />
              Move down
            </DropdownMenuItem>
            {columns && block.type === "h2" ? (
              <DropdownMenuItem onSelect={() => handlers.toggleWide(block)}>
                <WideIcon weight="bold" aria-hidden />
                {block.wide ? "Back to one column" : "Make section full width"}
              </DropdownMenuItem>
            ) : null}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Turn into</DropdownMenuLabel>
          {turnIntoKinds.map((kind) => (
            <DropdownMenuItem key={kind.type} onSelect={() => handlers.turnInto(block, kind.type)}>
              <span
                aria-hidden
                className="grid size-5 shrink-0 place-items-center rounded-xs border bg-background text-3xs font-semibold text-muted-foreground"
              >
                {kind.glyph}
              </span>
              {kind.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export { WikiGutter };
