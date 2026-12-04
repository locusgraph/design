import type * as React from "react";
import { caretOffset, splitAtCaret } from "../../dom/caret";
import { isEmptyElement } from "../../dom/inline-marks";
import { createBlock, indentOf, subtreeEnd } from "../../model/blocks";
import { containerTypes, listTypes } from "../../model/kinds";
import type { WikiBlock } from "../../model/types";
import type { WikiHandlerContext } from "../handler-context";
import { indexOf, setIndent, turnInto } from "../operations";

function openLineAbove(
  context: WikiHandlerContext,
  block: WikiBlock,
  element: HTMLDivElement,
  afterHtml: string
) {
  element.innerHTML = afterHtml;
  const type = listTypes.includes(block.type) ? block.type : "p";
  const above = createBlock(type, "", { indent: block.indent });
  const doc = context.store.docRef.current;
  const index = indexOf(context.store, block.id);
  context.store.commit([...doc.slice(0, index), above, ...doc.slice(index)], {
    structural: true,
    focus: { id: block.id, at: "start" },
  });
}

function splitBlock(context: WikiHandlerContext, block: WikiBlock, element: HTMLDivElement) {
  const atStart = caretOffset(element) === 0 && !isEmptyElement(element);
  const [beforeHtml, afterHtml] = splitAtCaret(element);
  if (atStart) {
    openLineAbove(context, block, element, afterHtml);
    return;
  }
  element.innerHTML = beforeHtml;
  const intoToggle = block.type === "toggle" && !!block.open;
  const continues = listTypes.includes(block.type);
  const next = createBlock(intoToggle ? "p" : continues ? block.type : "p", afterHtml, {
    indent: indentOf(block) + (intoToggle ? 1 : 0),
    ...(block.type === "toggle" && !intoToggle ? { open: true } : {}),
  });
  const doc = context.store.docRef.current.map((item) =>
    item.id === block.id ? { ...item, html: beforeHtml } : item
  );
  const index = doc.findIndex((item) => item.id === block.id);
  const at = block.type === "toggle" && !block.open ? subtreeEnd(doc, index) : index + 1;
  context.store.commit([...doc.slice(0, at), next, ...doc.slice(at)], {
    structural: true,
    focus: { id: next.id, at: "start" },
  });
}

function handleEnterKey(
  context: WikiHandlerContext,
  block: WikiBlock,
  element: HTMLDivElement,
  event: React.KeyboardEvent
) {
  if (event.key !== "Enter") return false;
  const modified = event.metaKey || event.ctrlKey;
  event.preventDefault();
  if (block.type === "code" && !modified) {
    document.execCommand("insertText", false, "\n");
    return true;
  }
  if (event.shiftKey) {
    document.execCommand("insertLineBreak");
    return true;
  }
  if (isEmptyElement(element) && containerTypes.includes(block.type)) {
    if (indentOf(block) > 0) setIndent(context.store, block.id, -1);
    else turnInto(context.store, block.id, "p");
    return true;
  }
  splitBlock(context, block, element);
  return true;
}

export { handleEnterKey };
