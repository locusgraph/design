import type * as React from "react";
import { caretOffset, selectRange, textBeforeCaret } from "../../dom/caret";
import { toggleInlineCode } from "../../dom/inline-marks";
import { cleanHtml } from "../../model/html";
import type { WikiBlock, WikiBlockType } from "../../model/types";
import type { WikiHandlerContext } from "../handler-context";
import { duplicateBlock, patchBlock, turnInto } from "../operations";

const headingByDigit: WikiBlockType[] = ["p", "h1", "h2", "h3"];

const markdownPrefixes: Record<string, WikiBlockType> = {
  "#": "h1",
  "##": "h2",
  "###": "h3",
  "-": "bullet",
  "*": "bullet",
  "+": "bullet",
  "[]": "todo",
  "[ ]": "todo",
  "[x]": "todo",
  ">": "toggle",
  '"': "quote",
};

function headingFor(event: React.KeyboardEvent) {
  if (event.getModifierState("AltGraph")) return undefined;
  const digit = /^(?:Digit|Numpad)(\d)$/.exec(event.code)?.[1];
  return digit === undefined ? undefined : headingByDigit[Number(digit)];
}

function handleShortcutKey(
  context: WikiHandlerContext,
  block: WikiBlock,
  element: HTMLDivElement,
  event: React.KeyboardEvent
) {
  if (!(event.metaKey || event.ctrlKey)) return false;
  const key = event.key.toLowerCase();
  const plain = !event.altKey && !event.shiftKey;
  const run = (action: () => void) => {
    event.preventDefault();
    event.stopPropagation();
    action();
    return true;
  };
  if (key === "z") return run(() => context.store.undo(event.shiftKey));
  if (key === "y") return run(() => context.store.undo(true));
  if (plain && key === "b") return run(() => document.execCommand("bold"));
  if (plain && key === "i") return run(() => document.execCommand("italic"));
  if (plain && key === "u") return run(() => document.execCommand("underline"));
  if (key === "e") return run(() => toggleInlineCode(element));
  if (event.shiftKey && key === "s") return run(() => document.execCommand("strikeThrough"));
  if (key === "d") return run(() => duplicateBlock(context.store, block.id));
  const heading = event.altKey ? headingFor(event) : undefined;
  if (heading) return run(() => turnInto(context.store, block.id, heading));
  return false;
}

function handleMarkdownPrefix(
  context: WikiHandlerContext,
  block: WikiBlock,
  element: HTMLDivElement,
  event: React.KeyboardEvent
) {
  if (event.key !== " " || block.type === "code") return false;
  const caret = caretOffset(element);
  const prefix = textBeforeCaret(element, 6);
  if (prefix.length !== caret) return false;
  const type = markdownPrefixes[prefix] ?? (/^\d+\.$/.test(prefix) ? "numbered" : undefined);
  if (!type || type === block.type) return false;
  event.preventDefault();
  selectRange(element, 0, caret)?.deleteContents();
  const html = cleanHtml(element.innerHTML);
  element.innerHTML = html;
  patchBlock(
    context.store,
    block.id,
    { type, html, checked: prefix === "[x]", ...(type === "toggle" ? { open: true } : {}) },
    { structural: true, focus: { id: block.id, at: "start" } }
  );
  return true;
}

export { handleMarkdownPrefix, handleShortcutKey };
