"use client";

import * as React from "react";
import { caretRect } from "../../dom/caret";
import { menuItemsFor, type WikiLookup, type WikiMenu, type WikiMenuKind } from "./menu-items";

type InlineMenuControl = {
  menu: WikiMenu | null;
  current: () => WikiMenu | null;
  open: (kind: WikiMenuKind, blockId: string, start: number, asBlock?: boolean) => void;
  update: (menu: WikiMenu) => void;
  close: () => void;
  itemCount: () => number;
};

function useInlineMenu(lookup: WikiLookup): InlineMenuControl {
  const [menu, setMenu] = React.useState<WikiMenu | null>(null);
  const menuRef = React.useRef<WikiMenu | null>(null);
  const lookupRef = React.useRef(lookup);

  React.useLayoutEffect(() => {
    lookupRef.current = lookup;
  });

  const update = (next: WikiMenu | null) => {
    menuRef.current = next;
    setMenu(next);
  };

  return {
    menu,
    current: () => menuRef.current,
    open: (kind, blockId, start, asBlock = false) => {
      const rect = caretRect();
      update({
        kind,
        blockId,
        start,
        query: "",
        index: 0,
        x: rect?.left ?? 0,
        y: (rect?.bottom ?? 0) + 6,
        asBlock,
      });
    },
    update,
    close: () => update(null),
    itemCount: () => menuItemsFor(menuRef.current, lookupRef.current).length,
  };
}

export { type InlineMenuControl, useInlineMenu };
