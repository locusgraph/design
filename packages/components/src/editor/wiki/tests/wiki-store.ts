import type { WikiStore } from "../core/use-wiki-document";
import type { WikiBlock } from "../model/types";

export function storeOf(doc: WikiBlock[]) {
  const store: WikiStore = {
    docRef: { current: doc },
    elements: { current: new Map() },
    activeId: { current: null },
    commit: (next) => {
      store.docRef.current = next;
    },
    undo: () => {},
  };
  return store;
}

export function outline(store: WikiStore) {
  return store.docRef.current.map((block) => `${block.id}:${block.indent ?? 0}`);
}
