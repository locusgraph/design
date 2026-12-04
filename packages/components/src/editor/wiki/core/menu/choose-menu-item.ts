import { caretOffset, selectRange } from "../../dom/caret";
import { announceInput, insertMention } from "../../dom/inline-marks";
import { createBlock, indentOf } from "../../model/blocks";
import { cleanHtml } from "../../model/html";
import { atomicTypes } from "../../model/kinds";
import type { WikiBlock, WikiBlockType } from "../../model/types";
import { elementOf, type WikiHandlerContext } from "../handler-context";
import { indexOf, insertAfter, turnInto } from "../operations";
import { menuItemsFor, type WikiMenu, type WikiMenuItem } from "./menu-items";

function placePageLink(
  context: WikiHandlerContext,
  menu: WikiMenu,
  pageId: string,
  element: HTMLElement
) {
  const { store } = context;
  const doc = store.docRef.current;
  const index = indexOf(store, menu.blockId);
  const current = doc[index];
  if (!current) return;
  const after = createBlock();
  const focus = { id: after.id, at: "start" as const };
  if (!cleanHtml(element.innerHTML)) {
    const link: WikiBlock = { ...current, type: "link", html: "", pageId, placeholder: undefined };
    store.commit([...doc.slice(0, index), link, after, ...doc.slice(index + 1)], {
      structural: true,
      focus,
    });
    return;
  }
  const link = createBlock("link", "", { pageId, indent: indentOf(current) });
  store.commit([...doc.slice(0, index + 1), link, after, ...doc.slice(index + 1)], {
    structural: true,
    focus,
  });
}

function extrasForNew(type: WikiBlockType): Partial<WikiBlock> {
  if (type === "callout") return { emoji: "💡" };
  if (type === "toggle") return { open: true };
  return {};
}

function placeBlock(
  context: WikiHandlerContext,
  menu: WikiMenu,
  type: WikiBlockType,
  element: HTMLElement
) {
  if (!cleanHtml(element.innerHTML)) {
    element.innerHTML = "";
    announceInput(element);
    turnInto(context.store, menu.blockId, type, "start");
    return;
  }
  announceInput(element);
  const added = createBlock(type, "", extrasForNew(type));
  if (!atomicTypes.includes(type)) {
    insertAfter(context.store, menu.blockId, [added]);
    return;
  }
  const after = createBlock();
  insertAfter(context.store, menu.blockId, [added, after], { id: after.id, at: "start" });
}

function placeMention(
  context: WikiHandlerContext,
  menu: WikiMenu,
  item: WikiMenuItem,
  element: HTMLElement
) {
  const kind = menu.kind === "person" ? "person" : "page";
  const label =
    kind === "person"
      ? item.label
      : (context.lookup.pages.find((page) => page.id === item.key)?.title ?? item.label);
  insertMention(kind, item.key, label);
  announceInput(element);
}

function chooseMenuItem(context: WikiHandlerContext, index: number) {
  const menu = context.menu.current();
  const item = menuItemsFor(menu, context.lookup)[index];
  const element = menu ? elementOf(context, menu.blockId) : undefined;
  context.menu.close();
  if (!menu || !item || !element) return;
  const caret = caretOffset(element);
  const typedEnd = menu.asBlock ? caret : Math.max(caret, menu.start + 1);
  selectRange(element, menu.start, typedEnd)?.deleteContents();
  if (menu.kind === "slash" && item.key === "link") {
    announceInput(element);
    context.menu.open("page", menu.blockId, caretOffset(element), true);
    return;
  }
  if (menu.kind === "page" && menu.asBlock) {
    announceInput(element);
    placePageLink(context, menu, item.key, element);
    return;
  }
  if (menu.kind === "slash") {
    placeBlock(context, menu, item.key as WikiBlockType, element);
    return;
  }
  placeMention(context, menu, item, element);
}

export { chooseMenuItem };
