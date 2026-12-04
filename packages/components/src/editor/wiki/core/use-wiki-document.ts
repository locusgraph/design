"use client";

import * as React from "react";
import { setCaret } from "../dom/caret";
import { createBlock } from "../model/blocks";
import type { WikiBlock, WikiFocus } from "../model/types";

type CommitOptions = { structural?: boolean; focus?: WikiFocus };

type WikiDocumentOptions = {
  value?: WikiBlock[];
  defaultValue?: WikiBlock[];
  onValueChange?: (value: WikiBlock[]) => void;
};

type WikiStore = {
  docRef: React.RefObject<WikiBlock[]>;
  elements: React.RefObject<Map<string, HTMLDivElement>>;
  activeId: React.RefObject<string | null>;
  commit: (next: WikiBlock[], options?: CommitOptions) => void;
  undo: (redo?: boolean) => void;
};

const typingPause = 900;
const historyLimit = 200;

function useWikiDocument({ value, defaultValue, onValueChange }: WikiDocumentOptions) {
  const [uncontrolled, setUncontrolled] = React.useState<WikiBlock[]>(() =>
    defaultValue?.length ? defaultValue : [createBlock()]
  );
  const controlled = value !== undefined;
  const doc = controlled && value.length ? value : uncontrolled;
  const docRef = React.useRef(doc);
  const elements = React.useRef(new Map<string, HTMLDivElement>());
  const activeId = React.useRef<string | null>(null);
  const pendingFocus = React.useRef<WikiFocus | null>(null);
  const history = React.useRef({ past: [] as WikiBlock[][], future: [] as WikiBlock[][], last: 0 });

  React.useLayoutEffect(() => {
    docRef.current = doc;
  }, [doc]);

  React.useLayoutEffect(() => {
    const focus = pendingFocus.current;
    const element = focus ? elements.current.get(focus.id) : undefined;
    if (!focus || !element) return;
    setCaret(element, focus.at);
    pendingFocus.current = null;
  });

  const publish = (next: WikiBlock[]) => {
    docRef.current = next;
    if (!controlled) setUncontrolled(next);
    onValueChange?.(next);
  };

  const commit = (next: WikiBlock[], options: CommitOptions = {}) => {
    const log = history.current;
    const now = Date.now();
    if (options.structural || now - log.last > typingPause) {
      log.past.push(docRef.current);
      if (log.past.length > historyLimit) log.past.shift();
      log.future = [];
      log.last = options.structural ? 0 : now;
    }
    if (options.focus) pendingFocus.current = options.focus;
    publish(next);
  };

  const undo = (redo = false) => {
    const log = history.current;
    const snapshot = redo ? log.future.pop() : log.past.pop();
    if (!snapshot) return;
    (redo ? log.past : log.future).push(docRef.current);
    log.last = 0;
    const active = activeId.current;
    const keep = active && snapshot.some((block) => block.id === active) ? active : snapshot[0]?.id;
    if (keep) pendingFocus.current = { id: keep, at: "end" };
    publish(snapshot);
  };

  const store: WikiStore = { docRef, elements, activeId, commit, undo };
  return { doc, store };
}

export { type CommitOptions, useWikiDocument, type WikiDocumentOptions, type WikiStore };
