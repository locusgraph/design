import type * as React from "react";
import { caretOffset, caretOnEdgeLine, selectionIn, setCaret, textLength } from "../../dom/caret";
import { isEmptyElement } from "../../dom/inline-marks";
import { indentOf } from "../../model/blocks";
import { cleanHtml, escapeHtml } from "../../model/html";
import type { WikiBlock } from "../../model/types";
import { elementOf, visibleNeighbour, type WikiHandlerContext } from "../handler-context";
import { indexOf, setIndent, turnInto } from "../operations";

function mergeIntoPrevious(context: WikiHandlerContext, block: WikiBlock, element: HTMLDivElement) {
  const { store } = context;
  const doc = store.docRef.current;
  const index = indexOf(store, block.id);
  const previous = doc[index - 1];
  if (!previous) return;
  if (previous.type === "divider") {
    store.commit(
      doc.filter((item) => item.id !== previous.id),
      { structural: true, focus: { id: block.id, at: "start" } }
    );
    return;
  }
  if (previous.type === "pages" || previous.type === "link" || previous.type === "video") {
    if (!isEmptyElement(element)) return;
    const above = visibleNeighbour(context, previous.id, -1);
    store.commit(
      doc.filter((item) => item.id !== block.id),
      {
        structural: true,
        focus: above ? { id: above.id, at: "end" } : undefined,
      }
    );
    return;
  }
  const target = visibleNeighbour(context, block.id, -1) ?? previous;
  const targetElement = elementOf(context, target.id);
  const merged =
    target.type === "code"
      ? target.html + escapeHtml(element.textContent ?? "")
      : cleanHtml(target.html + element.innerHTML);
  store.commit(
    doc
      .filter((item) => item.id !== block.id)
      .map((item) => (item.id === target.id ? { ...item, html: merged } : item)),
    {
      structural: true,
      focus: { id: target.id, at: targetElement ? textLength(targetElement) : "end" },
    }
  );
}

function handleBackspace(context: WikiHandlerContext, block: WikiBlock, element: HTMLDivElement) {
  if (block.type !== "p") turnInto(context.store, block.id, "p", "start");
  else if (indentOf(block) > 0) setIndent(context.store, block.id, -1);
  else mergeIntoPrevious(context, block, element);
}

const embedTypes = new Set(["pages", "link", "video"]);

function handleDelete(context: WikiHandlerContext, block: WikiBlock, element: HTMLDivElement) {
  const doc = context.store.docRef.current;
  const following = doc
    .slice(indexOf(context.store, block.id) + 1)
    .find((item) => !context.hidden.has(item.id));
  if (following?.type === "divider") {
    context.store.commit(
      doc.filter((item) => item.id !== following.id),
      { structural: true, focus: { id: block.id, at: textLength(element) } }
    );
    return true;
  }
  if (following && embedTypes.has(following.type)) return true;
  const next = visibleNeighbour(context, block.id, 1);
  if (!next) return false;
  const at = textLength(element);
  context.store.commit(
    context.store.docRef.current
      .filter((item) => item.id !== next.id)
      .map((item) =>
        item.id === block.id ? { ...item, html: cleanHtml(element.innerHTML + next.html) } : item
      ),
    { structural: true, focus: { id: block.id, at } }
  );
  return true;
}

function moveAcrossBlocks(
  context: WikiHandlerContext,
  block: WikiBlock,
  element: HTMLDivElement,
  event: React.KeyboardEvent
) {
  const backwards = event.key === "ArrowUp" || event.key === "ArrowLeft";
  const atEdge =
    event.key === "ArrowUp" || event.key === "ArrowDown"
      ? caretOnEdgeLine(element, backwards ? "first" : "last")
      : caretOffset(element) === (backwards ? 0 : textLength(element));
  if (!atEdge) return;
  const neighbour = visibleNeighbour(context, block.id, backwards ? -1 : 1);
  const target = neighbour ? elementOf(context, neighbour.id) : undefined;
  if (target) {
    event.preventDefault();
    setCaret(target, backwards ? "end" : "start");
  } else if (backwards && context.onExitTop) {
    event.preventDefault();
    context.onExitTop();
  }
}

const arrowKeys = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);

function handleEditKey(
  context: WikiHandlerContext,
  block: WikiBlock,
  element: HTMLDivElement,
  event: React.KeyboardEvent
) {
  const collapsed = !!selectionIn(element)?.collapsed;
  if (event.key === "Backspace" && collapsed && caretOffset(element) === 0) {
    event.preventDefault();
    handleBackspace(context, block, element);
  } else if (event.key === "Delete" && collapsed && caretOffset(element) === textLength(element)) {
    if (handleDelete(context, block, element)) event.preventDefault();
  } else if (event.key === "Tab") {
    event.preventDefault();
    if (block.type === "code") document.execCommand("insertText", false, "  ");
    else setIndent(context.store, block.id, event.shiftKey ? -1 : 1);
  } else if (arrowKeys.has(event.key) && collapsed) {
    moveAcrossBlocks(context, block, element, event);
  } else if (event.key === "Escape") {
    element.blur();
  }
}

export { handleEditKey };
