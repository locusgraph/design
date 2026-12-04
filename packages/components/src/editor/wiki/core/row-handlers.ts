import type * as React from "react";
import { setCaret } from "../dom/caret";
import { createBlock, indentOf } from "../model/blocks";
import { calloutEmoji } from "../model/kinds";
import type { WikiBlock, WikiBlockType, WikiVideo } from "../model/types";
import { elementOf, visibleNeighbour, type WikiHandlerContext } from "./handler-context";
import { handleKeyDown } from "./keys/handle-key-down";
import {
  addChild,
  duplicateBlock,
  insertAfter,
  moveBlock,
  moveByStep,
  patchBlock,
  removeBlock,
  turnInto,
} from "./operations";
import { handleInput, handlePaste } from "./wiki-input";

type DropTarget = { id: string; position: "before" | "after" };

type DragControl = {
  dragId: string | null;
  setDragId: (id: string | null) => void;
  setDropTarget: (target: DropTarget | null) => void;
  dropTarget: DropTarget | null;
};

type RowHandlers = ReturnType<typeof createRowHandlers>;

function nextEmoji(block: WikiBlock) {
  const current = calloutEmoji.indexOf(block.emoji ?? "💡");
  return calloutEmoji[(current + 1) % calloutEmoji.length];
}

function createRowHandlers(
  context: WikiHandlerContext,
  drag: DragControl,
  onActiveBlock?: (id: string | null) => void
) {
  const { store } = context;
  const structural = (block: WikiBlock, patch: Partial<WikiBlock>) =>
    patchBlock(store, block.id, patch, { structural: true });

  return {
    register: (id: string, element: HTMLDivElement | null) => {
      if (element) store.elements.current.set(id, element);
      else store.elements.current.delete(id);
    },
    input: (block: WikiBlock, element: HTMLDivElement, event: React.FormEvent) =>
      handleInput(context, block, element, event),
    keyDown: (block: WikiBlock, element: HTMLDivElement, event: React.KeyboardEvent) =>
      handleKeyDown(context, block, element, event),
    paste: (block: WikiBlock, element: HTMLDivElement, event: React.ClipboardEvent) =>
      handlePaste(context, block, element, event),
    focus: (block: WikiBlock) => {
      store.activeId.current = block.id;
      onActiveBlock?.(block.id);
    },
    blur: () => {
      store.activeId.current = null;
      onActiveBlock?.(null);
      context.menu.close();
    },
    toggleChecked: (block: WikiBlock) => structural(block, { checked: !block.checked }),
    toggleOpen: (block: WikiBlock) => structural(block, { open: !block.open }),
    setVideo: (block: WikiBlock, video: WikiVideo) => structural(block, { video }),
    cycleEmoji: (block: WikiBlock) => structural(block, { emoji: nextEmoji(block) }),
    toggleWide: (block: WikiBlock) => structural(block, { wide: !block.wide }),
    turnInto: (block: WikiBlock, type: WikiBlockType) => turnInto(store, block.id, type),
    duplicate: (block: WikiBlock) => duplicateBlock(store, block.id),
    move: (block: WikiBlock, step: -1 | 1) => moveByStep(store, block.id, step),
    addChild: (block: WikiBlock) => addChild(store, block),
    remove: (block: WikiBlock) => {
      const above = visibleNeighbour(context, block.id, -1);
      removeBlock(store, block.id, above ? { id: above.id, at: "end" } : undefined);
    },
    addBelow: (block: WikiBlock) => {
      const added = createBlock("p", "/", { indent: indentOf(block) });
      insertAfter(store, block.id, [added], { id: added.id, at: "end" });
      requestAnimationFrame(() => {
        const element = elementOf(context, added.id);
        if (!element) return;
        setCaret(element, "end");
        context.menu.open("slash", added.id, 0);
      });
    },
    dragStart: (block: WikiBlock, event: React.DragEvent<HTMLElement>) => {
      drag.setDragId(block.id);
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", block.id);
      const row = event.currentTarget.closest<HTMLElement>("[data-slot=wiki-block]");
      if (row) event.dataTransfer.setDragImage(row, 20, 12);
    },
    dragEnd: () => {
      drag.setDragId(null);
      drag.setDropTarget(null);
    },
    dragOver: (block: WikiBlock, event: React.DragEvent<HTMLDivElement>) => {
      if (!drag.dragId || drag.dragId === block.id) return;
      event.preventDefault();
      const rect = event.currentTarget.getBoundingClientRect();
      const position = event.clientY < rect.top + rect.height / 2 ? "before" : "after";
      drag.setDropTarget({ id: block.id, position });
    },
    drop: (event: React.DragEvent) => {
      event.preventDefault();
      if (drag.dragId && drag.dropTarget) {
        moveBlock(store, drag.dragId, drag.dropTarget.id, drag.dropTarget.position);
      }
      drag.setDragId(null);
      drag.setDropTarget(null);
    },
  };
}

export { createRowHandlers, type DragControl, type DropTarget, type RowHandlers };
