import { caretOffset } from "../dom/caret";
import { createBlock, indentOf, newBlockId, subtreeEnd } from "../model/blocks";
import { escapeHtml } from "../model/html";
import { atomicTypes } from "../model/kinds";
import type { WikiBlock, WikiBlockType, WikiFocus } from "../model/types";
import type { CommitOptions, WikiStore } from "./use-wiki-document";

function indexOf(store: WikiStore, id: string) {
  return store.docRef.current.findIndex((block) => block.id === id);
}

function patchBlock(
  store: WikiStore,
  id: string,
  patch: Partial<WikiBlock>,
  options?: CommitOptions
) {
  store.commit(
    store.docRef.current.map((block) => (block.id === id ? { ...block, ...patch } : block)),
    options
  );
}

function insertAfter(store: WikiStore, id: string, added: WikiBlock[], focus?: WikiFocus) {
  const doc = store.docRef.current;
  const index = indexOf(store, id);
  const first = added[0];
  store.commit([...doc.slice(0, index + 1), ...added, ...doc.slice(index + 1)], {
    structural: true,
    focus: focus ?? (first ? { id: first.id, at: "start" } : undefined),
  });
}

function removeBlock(store: WikiStore, id: string, focus?: WikiFocus) {
  const rest = store.docRef.current.filter((block) => block.id !== id);
  store.commit(rest.length ? rest : [createBlock()], { structural: true, focus });
}

function extrasFor(
  type: WikiBlockType,
  block: WikiBlock,
  element?: HTMLElement
): Partial<WikiBlock> {
  if (type === "callout") return { emoji: block.emoji ?? "💡" };
  if (type === "toggle") return { open: true };
  if (type === "code") return { html: escapeHtml(element?.textContent ?? "") };
  return {};
}

function turnInto(store: WikiStore, id: string, type: WikiBlockType, at: WikiFocus["at"] = "end") {
  const doc = store.docRef.current;
  const index = indexOf(store, id);
  const block = doc[index];
  if (!block) return;
  if (atomicTypes.includes(type)) {
    const next = createBlock();
    const made: WikiBlock = { ...block, type, html: "", placeholder: undefined };
    store.commit([...doc.slice(0, index), made, next, ...doc.slice(index + 1)], {
      structural: true,
      focus: { id: next.id, at: "start" },
    });
    return;
  }
  const extras = extrasFor(type, block, store.elements.current.get(id));
  patchBlock(store, id, { type, ...extras }, { structural: true, focus: { id, at } });
}

function setIndent(store: WikiStore, id: string, delta: 1 | -1) {
  const doc = store.docRef.current;
  const index = indexOf(store, id);
  const current = indentOf(doc[index]);
  const max = index === 0 ? 0 : Math.min(4, indentOf(doc[index - 1]) + 1);
  const next = Math.max(0, Math.min(max, current + delta));
  if (next === current) return;
  const element = store.elements.current.get(id);
  const end = subtreeEnd(doc, index);
  const shift = next - current;
  store.commit(
    doc.map((block, position) =>
      position >= index && position < end
        ? { ...block, indent: Math.max(0, indentOf(block) + shift) }
        : block
    ),
    { structural: true, focus: { id, at: element ? caretOffset(element) : "end" } }
  );
}

function moveBlock(store: WikiStore, id: string, targetId: string, position: "before" | "after") {
  const doc = store.docRef.current;
  const index = indexOf(store, id);
  const chunk = doc.slice(index, subtreeEnd(doc, index));
  if (chunk.some((block) => block.id === targetId)) return;
  const rest = [...doc.slice(0, index), ...doc.slice(index + chunk.length)];
  let target = rest.findIndex((block) => block.id === targetId);
  if (position === "after") target = subtreeEnd(rest, target);
  const anchor = rest[position === "after" ? target - 1 : target];
  const shift = indentOf(anchor) - indentOf(chunk[0]);
  const moved = chunk.map((block) => ({ ...block, indent: Math.max(0, indentOf(block) + shift) }));
  store.commit([...rest.slice(0, target), ...moved, ...rest.slice(target)], { structural: true });
}

function moveByStep(store: WikiStore, id: string, step: -1 | 1) {
  const doc = store.docRef.current;
  const index = indexOf(store, id);
  const other = step < 0 ? doc[index - 1] : doc[subtreeEnd(doc, index)];
  if (other) moveBlock(store, id, other.id, step < 0 ? "before" : "after");
}

function duplicateBlock(store: WikiStore, id: string) {
  const doc = store.docRef.current;
  const index = indexOf(store, id);
  const end = subtreeEnd(doc, index);
  const copies = doc.slice(index, end).map((block) => ({ ...block, id: newBlockId() }));
  const first = copies[0];
  store.commit([...doc.slice(0, end), ...copies, ...doc.slice(end)], {
    structural: true,
    focus: first ? { id: first.id, at: "end" } : undefined,
  });
}

function addChild(store: WikiStore, block: WikiBlock) {
  const doc = store.docRef.current;
  const index = indexOf(store, block.id);
  const child = createBlock("p", "", { indent: indentOf(block) + 1 });
  store.commit([...doc.slice(0, index + 1), child, ...doc.slice(index + 1)], {
    structural: true,
    focus: { id: child.id, at: "start" },
  });
}

export {
  addChild,
  duplicateBlock,
  indexOf,
  insertAfter,
  moveBlock,
  moveByStep,
  patchBlock,
  removeBlock,
  setIndent,
  turnInto,
};
