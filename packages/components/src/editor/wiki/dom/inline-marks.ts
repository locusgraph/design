import { mentionHtml } from "../model/html";
import type { WikiMentionKind } from "../model/types";
import { caretOffset, selectRange, textBeforeCaret } from "./caret";

function isEmptyElement(element: HTMLElement) {
  return (element.textContent ?? "") === "" && !element.querySelector("[data-mention]");
}

function announceInput(element: HTMLElement) {
  element.dispatchEvent(new Event("input", { bubbles: true }));
}

function placeCaretAfter(node: Node) {
  const selection = window.getSelection();
  const range = document.createRange();
  range.setStartAfter(node);
  range.collapse(true);
  selection?.removeAllRanges();
  selection?.addRange(range);
}

function toggleInlineCode(element: HTMLElement) {
  const selection = window.getSelection();
  if (!selection?.rangeCount) return;
  const range = selection.getRangeAt(0);
  const inCode = range.startContainer.parentElement?.closest("code");
  if (inCode && element.contains(inCode)) {
    inCode.replaceWith(...Array.from(inCode.childNodes));
  } else {
    if (range.collapsed) return;
    const code = document.createElement("code");
    code.appendChild(range.extractContents());
    range.insertNode(code);
    const selected = document.createRange();
    selected.selectNodeContents(code);
    selection.removeAllRanges();
    selection.addRange(selected);
  }
  announceInput(element);
}

const markPatterns: { pattern: RegExp; tag: string }[] = [
  { pattern: /\*\*([^*\s][^*]*?)\*\*$/, tag: "b" },
  { pattern: /~~([^~\s][^~]*?)~~$/, tag: "s" },
  { pattern: /`([^`]+)`$/, tag: "code" },
  { pattern: /(?:^|[^*])(\*([^*\s][^*]*?)\*)$/, tag: "i" },
];

function findClosedMark(tail: string) {
  for (const { pattern, tag } of markPatterns) {
    const match = tail.match(pattern);
    if (!match) continue;
    if (tag === "i") return { tag, full: match[1] ?? "", inner: match[2] ?? "" };
    return { tag, full: match[0], inner: match[1] ?? "" };
  }
  return null;
}

function applyClosedMark(element: HTMLElement) {
  const mark = findClosedMark(textBeforeCaret(element, 200));
  if (!mark) return false;
  const caret = caretOffset(element);
  const range = selectRange(element, caret - mark.full.length, caret);
  if (!range) return false;
  range.deleteContents();
  const node = document.createElement(mark.tag);
  node.textContent = mark.inner;
  range.insertNode(node);
  const spacer = document.createTextNode("​");
  node.after(spacer);
  placeCaretAfter(spacer);
  return true;
}

function insertMention(kind: WikiMentionKind, id: string, label: string) {
  const selection = window.getSelection();
  const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
  if (!range) return;
  const template = document.createElement("template");
  template.innerHTML = `${mentionHtml(kind, id, label)} `;
  const last = template.content.lastChild;
  range.insertNode(template.content);
  if (last) placeCaretAfter(last);
}

export { announceInput, applyClosedMark, insertMention, isEmptyElement, toggleInlineCode };
