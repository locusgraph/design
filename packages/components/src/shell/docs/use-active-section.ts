"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  readScrollRoot,
  type ScrollRootOptions,
  watchScrollRoot,
} from "./on-this-page/scroll-root";

const SMOOTH_SCROLL_MS = 800;

function lastSectionAboveLine(ids: string[], activeLineY: number) {
  let current = ids[0];
  for (const id of ids) {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    if (top !== undefined && top <= activeLineY) {
      current = id;
    }
  }
  return current;
}

function useActiveSection(sectionIds: string[], options: ScrollRootOptions = {}) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");
  const pinnedUntil = useRef(0);
  const followScroll = useCallback((id: string) => {
    if (Date.now() > pinnedUntil.current) {
      setActiveId(id);
    }
  }, []);
  const pinSection = useCallback((id: string) => {
    pinnedUntil.current = Date.now() + SMOOTH_SCROLL_MS;
    setActiveId(id);
  }, []);
  const idsKey = sectionIds.join(" ");
  const { scrollContainerId, activeLine } = options;

  useEffect(() => {
    const ids = idsKey.split(" ").filter(Boolean);
    const rootOptions = { scrollContainerId, activeLine };
    let frame = 0;
    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const root = readScrollRoot(rootOptions);
        const lastId = ids.at(-1);
        const current =
          root.isScrolledToEnd && lastId ? lastId : lastSectionAboveLine(ids, root.activeLineY);
        if (current) {
          followScroll(current);
        }
      });
    };
    updateActiveSection();
    const stopWatching = watchScrollRoot(rootOptions, updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      stopWatching();
    };
  }, [idsKey, scrollContainerId, activeLine, followScroll]);

  return [activeId, pinSection] as const;
}

export { useActiveSection };
