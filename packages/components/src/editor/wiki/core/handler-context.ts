import { atomicTypes } from "../model/kinds";
import type { WikiBlock } from "../model/types";
import type { WikiLookup } from "./menu/menu-items";
import type { InlineMenuControl } from "./menu/use-inline-menu";
import type { WikiStore } from "./use-wiki-document";

type WikiHandlerContext = {
  store: WikiStore;
  menu: InlineMenuControl;
  lookup: WikiLookup;
  hidden: Set<string>;
  onExitTop?: () => void;
};

function visibleNeighbour(
  context: WikiHandlerContext,
  id: string,
  step: -1 | 1
): WikiBlock | undefined {
  const doc = context.store.docRef.current;
  let index = doc.findIndex((block) => block.id === id) + step;
  while (index >= 0 && index < doc.length) {
    const block = doc[index];
    if (block && !context.hidden.has(block.id) && !atomicTypes.includes(block.type)) return block;
    index += step;
  }
  return undefined;
}

function elementOf(context: WikiHandlerContext, id: string) {
  return context.store.elements.current.get(id);
}

export { elementOf, visibleNeighbour, type WikiHandlerContext };
