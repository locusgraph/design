import { cleanHtml } from "../model/html";

function isAtomic(node: Node) {
  return node instanceof HTMLElement && !node.isContentEditable && !!node.dataset.mention;
}

function isLineBreak(node: Node) {
  return node instanceof HTMLElement && node.tagName === "BR";
}

function textNodes(root: Node): Node[] {
  const nodes: Node[] = [];
  const walk = (parent: Node) => {
    for (const child of parent.childNodes) {
      if (child.nodeType === Node.TEXT_NODE || isAtomic(child) || isLineBreak(child)) {
        nodes.push(child);
      } else {
        walk(child);
      }
    }
  };
  walk(root);
  return nodes;
}

function lengthOf(node: Node) {
  return isLineBreak(node) ? 1 : (node.textContent ?? "").length;
}

function selectionIn(element: HTMLElement) {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return null;
  const range = selection.getRangeAt(0);
  return element.contains(range.startContainer) ? range : null;
}

function rangeBeforeCaret(element: HTMLElement) {
  const range = selectionIn(element);
  if (!range) return null;
  const before = document.createRange();
  before.selectNodeContents(element);
  before.setEnd(range.startContainer, range.startOffset);
  return before;
}

function caretOffset(element: HTMLElement) {
  const before = rangeBeforeCaret(element);
  if (!before) return 0;
  return textNodes(before.cloneContents()).reduce((sum, node) => sum + lengthOf(node), 0);
}

function plainText(element: HTMLElement) {
  return textNodes(element)
    .map((node) => (isLineBreak(node) ? "\n" : (node.textContent ?? "")))
    .join("");
}

function textLength(element: HTMLElement) {
  return textNodes(element).reduce((sum, node) => sum + lengthOf(node), 0);
}

function placeAtOffset(range: Range, element: HTMLElement, offset: number) {
  let left = offset;
  for (const node of textNodes(element)) {
    const length = lengthOf(node);
    if (left <= length) {
      if (node.nodeType === Node.TEXT_NODE) range.setStart(node, left);
      else if (left === 0) range.setStartBefore(node);
      else range.setStartAfter(node);
      return;
    }
    left -= length;
  }
  range.selectNodeContents(element);
  range.collapse(false);
}

function setCaret(element: HTMLElement, at: number | "start" | "end") {
  element.focus({ preventScroll: true });
  const selection = window.getSelection();
  if (!selection) return;
  const range = document.createRange();
  if (at === "start" || at === 0) range.setStart(element, 0);
  else if (at === "end") {
    range.selectNodeContents(element);
    range.collapse(false);
  } else placeAtOffset(range, element, at);
  range.collapse(true);
  selection.removeAllRanges();
  selection.addRange(range);
}

function selectRange(element: HTMLElement, from: number, to: number) {
  setCaret(element, from);
  const selection = window.getSelection();
  if (!selection?.rangeCount) return null;
  const start = selection.getRangeAt(0).cloneRange();
  setCaret(element, to);
  const end = selection.getRangeAt(0);
  const range = document.createRange();
  range.setStart(start.startContainer, start.startOffset);
  range.setEnd(end.startContainer, end.startOffset);
  selection.removeAllRanges();
  selection.addRange(range);
  return range;
}

function htmlOfRange(range: Range) {
  const box = document.createElement("div");
  box.appendChild(range.cloneContents());
  return cleanHtml(box.innerHTML);
}

function splitAtCaret(element: HTMLElement): [string, string] {
  const range = selectionIn(element);
  if (!range) return [element.innerHTML, ""];
  range.deleteContents();
  const before = document.createRange();
  before.selectNodeContents(element);
  before.setEnd(range.startContainer, range.startOffset);
  const after = document.createRange();
  after.selectNodeContents(element);
  after.setStart(range.startContainer, range.startOffset);
  return [htmlOfRange(before), htmlOfRange(after)];
}

function caretRect() {
  const selection = window.getSelection();
  if (!selection?.rangeCount) return null;
  const range = selection.getRangeAt(0).cloneRange();
  range.collapse(true);
  const rects = range.getClientRects();
  if (rects.length) return rects[0] ?? null;
  const marker = document.createElement("span");
  marker.textContent = "​";
  range.insertNode(marker);
  const rect = marker.getBoundingClientRect();
  marker.remove();
  return rect;
}

function caretOnEdgeLine(element: HTMLElement, edge: "first" | "last") {
  const rect = caretRect();
  if (!rect) return true;
  const box = element.getBoundingClientRect();
  const line = Number.parseFloat(getComputedStyle(element).lineHeight) || 24;
  return edge === "first" ? rect.top - box.top < line * 0.8 : box.bottom - rect.bottom < line * 0.8;
}

function textBeforeCaret(element: HTMLElement, count = 40) {
  return rangeBeforeCaret(element)?.toString().slice(-count) ?? "";
}

export {
  caretOffset,
  caretOnEdgeLine,
  caretRect,
  plainText,
  selectionIn,
  selectRange,
  setCaret,
  splitAtCaret,
  textBeforeCaret,
  textLength,
};
