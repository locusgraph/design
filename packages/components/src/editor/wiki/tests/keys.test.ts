import type * as React from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { installDom } from "../../../tests/support/dom";
import type { WikiHandlerContext } from "../core/handler-context";
import { handleKeyDown } from "../core/keys/handle-key-down";
import { chooseMenuItem } from "../core/menu/choose-menu-item";
import type { WikiMenu } from "../core/menu/menu-items";
import { setCaret } from "../dom/caret";
import type { WikiBlock } from "../model/types";
import { storeOf } from "./wiki-store";

beforeAll(installDom);

function contextFor(doc: WikiBlock[], menu: WikiMenu | null = null) {
  const store = storeOf(doc);
  let open = menu;
  const context: WikiHandlerContext = {
    store,
    hidden: new Set(),
    lookup: { people: [], pages: [{ id: "onboarding", title: "Onboarding" }] },
    menu: {
      menu: open,
      current: () => open,
      open: () => {},
      update: (next) => {
        open = next;
      },
      close: () => {
        open = null;
      },
      itemCount: () => 1,
    },
  };
  return context;
}

function editable(context: WikiHandlerContext, id: string, text: string) {
  const element = document.createElement("div");
  element.contentEditable = "true";
  element.textContent = text;
  document.body.append(element);
  context.store.elements.current.set(id, element as HTMLDivElement);
  return element as HTMLDivElement;
}

function press(
  key: string,
  extra: Partial<React.KeyboardEvent> = {},
  composing = false,
  altGraph = false
) {
  return {
    key,
    code: "",
    keyCode: 0,
    altKey: false,
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
    nativeEvent: { isComposing: composing },
    getModifierState: (name: string) => name === "AltGraph" && altGraph,
    preventDefault: vi.fn(),
    stopPropagation: vi.fn(),
    ...extra,
  } as unknown as React.KeyboardEvent;
}

const first: WikiBlock = { id: "a", type: "p", html: "intro" };
const second: WikiBlock = { id: "b", type: "p", html: "details" };

describe("wiki keys", () => {
  it("removes a divider on Delete instead of merging the text past it", () => {
    const context = contextFor([first, { id: "d", type: "divider", html: "" }, second]);
    const element = editable(context, "a", "intro");
    setCaret(element, "end");
    handleKeyDown(context, first, element, press("Delete"));
    expect(context.store.docRef.current.map((block) => [block.id, block.html])).toEqual([
      ["a", "intro"],
      ["b", "details"],
    ]);
  });

  it("leaves a video in place on Delete", () => {
    const video: WikiBlock = { id: "v", type: "video", html: "" };
    const context = contextFor([first, video, second]);
    const element = editable(context, "a", "intro");
    setCaret(element, "end");
    handleKeyDown(context, first, element, press("Delete"));
    expect(context.store.docRef.current.map((block) => block.id)).toEqual(["a", "v", "b"]);
  });

  it("turns a block into a heading with Cmd Option 2 on a Mac layout", () => {
    const context = contextFor([first]);
    const element = editable(context, "a", "intro");
    handleKeyDown(
      context,
      first,
      element,
      press("™", { metaKey: true, altKey: true, code: "Digit2" })
    );
    expect(context.store.docRef.current[0]?.type).toBe("h2");
  });

  it("lets Enter confirm a word being composed with an input method", () => {
    const context = contextFor([first]);
    const element = editable(context, "a", "nihon");
    setCaret(element, "end");
    const event = press("Enter", { keyCode: 229 }, true);
    handleKeyDown(context, first, element, event);
    expect(event.preventDefault).not.toHaveBeenCalled();
    expect(context.store.docRef.current).toHaveLength(1);
  });

  it("keeps the text after the caret when a page is picked from the link menu", () => {
    const menu: WikiMenu = {
      kind: "page",
      blockId: "a",
      start: 4,
      query: "",
      index: 0,
      x: 0,
      y: 0,
      asBlock: true,
    };
    const block: WikiBlock = { id: "a", type: "p", html: "see here" };
    const context = contextFor([block], menu);
    const element = editable(context, "a", "see here");
    setCaret(element, 4);
    chooseMenuItem(context, 0);
    expect(element.textContent).toBe("see here");
    expect(context.store.docRef.current.map((each) => each.type)).toEqual(["p", "link", "p"]);
  });

  it("leaves AltGr with a digit to type its character on Windows layouts", () => {
    const context = contextFor([first]);
    const element = editable(context, "a", "mail ");
    const event = press("@", { ctrlKey: true, altKey: true, code: "Digit2" }, false, true);
    handleKeyDown(context, first, element, event);
    expect(context.store.docRef.current[0]?.type).toBe("p");
    expect(event.preventDefault).not.toHaveBeenCalled();
  });

  it("merges the next visible block on Delete past a collapsed toggle's hidden children", () => {
    const toggle: WikiBlock = { id: "a", type: "toggle", html: "intro", open: false };
    const context = contextFor([toggle, { id: "d", type: "divider", html: "", indent: 1 }, second]);
    context.hidden.add("d");
    const element = editable(context, "a", "intro");
    setCaret(element, "end");
    handleKeyDown(context, toggle, element, press("Delete"));
    expect(context.store.docRef.current.map((block) => block.id)).toEqual(["a", "d"]);
  });
});
