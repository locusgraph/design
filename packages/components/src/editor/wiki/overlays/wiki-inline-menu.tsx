"use client";

import { Note as NoteIcon } from "@phosphor-icons/react/ssr";
import * as React from "react";
import { cn } from "../../../cn";
import { menuHeadings, type WikiMenu, type WikiMenuItem } from "../core/menu/menu-items";
import { menuItem, menuSurface } from "../wiki-styles";

type WikiInlineMenuProps = {
  menu: WikiMenu;
  items: WikiMenuItem[];
  onHover: (index: number) => void;
  onChoose: (index: number) => void;
};

const menuHeight = 320;
const menuWidth = 288;

const glyphClasses: Record<WikiMenu["kind"], string> = {
  slash: "size-9 rounded-sm border bg-background text-xs font-semibold text-muted-foreground",
  person: "size-6 rounded-pill bg-muted text-[0.6rem] font-semibold text-muted-foreground",
  page: "size-6 text-base",
};

function placement(menu: WikiMenu): React.CSSProperties {
  const left = Math.max(8, Math.min(menu.x, window.innerWidth - menuWidth - 8));
  const flip = menu.y + menuHeight > window.innerHeight;
  return flip ? { left, bottom: window.innerHeight - menu.y + 30 } : { left, top: menu.y };
}

function WikiInlineMenu({ menu, items, onHover, onChoose }: WikiInlineMenuProps) {
  const list = React.useRef<HTMLDivElement>(null);
  const heading = menuHeadings[menu.kind];

  React.useEffect(() => {
    list.current
      ?.querySelector(`[data-index="${menu.index}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [menu.index]);

  return (
    <div
      ref={list}
      role="listbox"
      aria-label={heading}
      data-slot="wiki-inline-menu"
      style={placement(menu)}
      onMouseDown={(event) => event.preventDefault()}
      className={cn(menuSurface, "fixed max-h-80 w-72 overflow-y-auto")}
    >
      <p className="locus-eyebrow px-2 pt-1.5 pb-1">{heading}</p>
      {items.length === 0 ? <p className="px-2 py-1.5 text-sm text-faint">No matches</p> : null}
      {items.map((item, index) => (
        <div
          key={item.key}
          role="option"
          tabIndex={-1}
          aria-selected={index === menu.index}
          data-index={index}
          onMouseMove={() => index !== menu.index && onHover(index)}
          onClick={() => onChoose(index)}
          onKeyDown={(event) => event.key === "Enter" && onChoose(index)}
          className={menuItem}
        >
          <span
            aria-hidden
            className={cn("grid shrink-0 place-items-center", glyphClasses[menu.kind])}
          >
            {menu.kind === "page" && !item.glyph ? (
              <NoteIcon weight="bold" className="size-4" />
            ) : (
              item.glyph
            )}
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="leading-tight">{item.label}</span>
            {item.hint ? <span className="truncate text-xs text-faint">{item.hint}</span> : null}
          </span>
          {item.shortcut ? (
            <span className="ml-auto font-mono text-xs text-faint">{item.shortcut}</span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export { WikiInlineMenu };
