import type * as React from "react";
import { caretOffset, plainText, splitAtCaret, textBeforeCaret } from "../dom/caret";
import { applyClosedMark, isEmptyElement } from "../dom/inline-marks";
import { createBlock } from "../model/blocks";
import { sanitizeHtml } from "../model/html";
import { markdownToBlocks } from "../model/markdown/markdown-in";
import type { WikiBlock } from "../model/types";
import { parseYouTube } from "../model/youtube";
import type { WikiHandlerContext } from "./handler-context";
import { indexOf, patchBlock, turnInto } from "./operations";

function saveHtml(context: WikiHandlerContext, block: WikiBlock, html: string) {
  context.store.commit(
    context.store.docRef.current.map((item) => (item.id === block.id ? { ...item, html } : item))
  );
}

function applyLiveShortcut(context: WikiHandlerContext, block: WikiBlock, element: HTMLElement) {
  const text = element.textContent ?? "";
  if (text === "---" || text === "***") {
    element.innerHTML = "";
    turnInto(context.store, block.id, "divider");
    return true;
  }
  if (text === "```") {
    element.innerHTML = "";
    patchBlock(
      context.store,
      block.id,
      { type: "code", html: "" },
      { structural: true, focus: { id: block.id, at: "start" } }
    );
    return true;
  }
  return false;
}

function followMenu(context: WikiHandlerContext, element: HTMLElement) {
  const menu = context.menu.current();
  if (!menu) return;
  const caret = caretOffset(element);
  if (caret < menu.start || (caret === menu.start && !menu.asBlock)) {
    context.menu.close();
    return;
  }
  const skip = menu.kind === "page" ? (menu.asBlock ? 0 : 2) : 1;
  const query = plainText(element).slice(menu.start + skip, caret);
  if (query.length > 24 || query.includes("\n") || /\s\s$/.test(query)) context.menu.close();
  else context.menu.update({ ...menu, query, index: 0 });
}

function openMenuFor(
  context: WikiHandlerContext,
  block: WikiBlock,
  element: HTMLElement,
  typed: string
) {
  const caret = caretOffset(element);
  const before = textBeforeCaret(element, 3);
  const atBoundary = /^\s?$/.test(before.slice(-2, -1));
  if (typed === "/" && atBoundary) context.menu.open("slash", block.id, caret - 1);
  else if (typed === "@" && atBoundary) context.menu.open("person", block.id, caret - 1);
  else if (typed === "[" && before.endsWith("[[")) context.menu.open("page", block.id, caret - 2);
}

function handleInput(
  context: WikiHandlerContext,
  block: WikiBlock,
  element: HTMLDivElement,
  event: React.FormEvent
) {
  if (isEmptyElement(element) && element.innerHTML !== "") element.innerHTML = "";
  element.dataset.empty = String(isEmptyElement(element));
  const typed = ((event.nativeEvent as InputEvent).data ?? "").slice(-1);
  const isCode = block.type === "code";
  const menuOpen = !!context.menu.current();
  if (!isCode && !menuOpen && "*`~".includes(typed) && typed && applyClosedMark(element)) {
    saveHtml(context, block, element.innerHTML);
    return;
  }
  if (!isCode && applyLiveShortcut(context, block, element)) return;
  saveHtml(context, block, element.innerHTML);
  if (context.menu.current()?.blockId === block.id) {
    followMenu(context, element);
    return;
  }
  if (!isCode && typed) openMenuFor(context, block, element, typed);
}

function pasteVideo(context: WikiHandlerContext, block: WikiBlock, text: string) {
  const video =
    !text.includes("\n") && /^https?:\/\//.test(text.trim()) ? parseYouTube(text) : null;
  if (!video) return false;
  const doc = context.store.docRef.current;
  const index = indexOf(context.store, block.id);
  const after = createBlock();
  const made: WikiBlock = { ...block, type: "video", html: "", video, placeholder: undefined };
  context.store.commit([...doc.slice(0, index), made, after, ...doc.slice(index + 1)], {
    structural: true,
    focus: { id: after.id, at: "start" },
  });
  return true;
}

function pasteMarkdown(
  context: WikiHandlerContext,
  block: WikiBlock,
  element: HTMLDivElement,
  text: string
) {
  const parsed = markdownToBlocks(text, context.lookup);
  const last = parsed.at(-1);
  if (!last) return;
  const [beforeHtml, afterHtml] = splitAtCaret(element);
  const doc = context.store.docRef.current;
  const index = indexOf(context.store, block.id);
  const head = beforeHtml ? [{ ...block, html: beforeHtml }] : [];
  const tail = afterHtml ? [createBlock("p", afterHtml)] : [];
  element.innerHTML = beforeHtml;
  context.store.commit(
    [...doc.slice(0, index), ...head, ...parsed, ...tail, ...doc.slice(index + 1)],
    {
      structural: true,
      focus: { id: last.id, at: "end" },
    }
  );
}

function handlePaste(
  context: WikiHandlerContext,
  block: WikiBlock,
  element: HTMLDivElement,
  event: React.ClipboardEvent
) {
  const text = event.clipboardData.getData("text/plain");
  const html = event.clipboardData.getData("text/html");
  event.preventDefault();
  if (block.type === "code") {
    document.execCommand("insertText", false, text);
    return;
  }
  if (block.type === "p" && isEmptyElement(element) && pasteVideo(context, block, text)) return;
  if (text.includes("\n")) {
    pasteMarkdown(context, block, element, text);
    return;
  }
  if (html) document.execCommand("insertHTML", false, sanitizeHtml(html));
  else document.execCommand("insertText", false, text);
}

export { handleInput, handlePaste };
