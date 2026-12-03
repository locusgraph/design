"use client";

import { useEffect, useState } from "react";
import { readScrollRoot, type ScrollRootOptions, watchScrollRoot } from "./scroll-root";

type SectionProgress = { activeIndex: number; progress: number; visible: boolean };

function contentEnd(sectionIds: string[], contentId?: string) {
  if (contentId) {
    return document.getElementById(contentId);
  }
  const firstHeading = document.getElementById(sectionIds[0] ?? "");
  return firstHeading?.closest("article") ?? firstHeading?.parentElement ?? null;
}

function clampUnit(value: number) {
  return Math.min(1, Math.max(0, value));
}

function measureSectionProgress(
  sectionIds: string[],
  contentId: string | undefined,
  alwaysVisible: boolean,
  rootOptions: ScrollRootOptions
): SectionProgress {
  const { activeLineY, isScrolledToEnd } = readScrollRoot(rootOptions);
  const tops = sectionIds.map(
    (id) => document.getElementById(id)?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY
  );
  const contentBottom =
    contentEnd(sectionIds, contentId)?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY;
  const passedCount = tops.filter((top) => top <= activeLineY).length;
  if (alwaysVisible && isScrolledToEnd) {
    return { activeIndex: sectionIds.length - 1, progress: 1, visible: true };
  }
  const activeIndex = alwaysVisible ? Math.max(0, passedCount - 1) : passedCount - 1;
  const sectionTop = tops[activeIndex] ?? 0;
  const sectionEnd = tops[activeIndex + 1] ?? contentBottom;
  const span = Math.max(1, sectionEnd - sectionTop);
  return {
    activeIndex,
    progress: Math.round(clampUnit((activeLineY - sectionTop) / span) * 1000) / 1000,
    visible: alwaysVisible || (activeIndex >= 0 && contentBottom > activeLineY),
  };
}

function isSameProgress(current: SectionProgress, next: SectionProgress) {
  return (
    current.activeIndex === next.activeIndex &&
    current.progress === next.progress &&
    current.visible === next.visible
  );
}

function useSectionProgress(
  sectionIds: string[],
  contentId: string | undefined,
  alwaysVisible: boolean,
  { scrollContainerId, activeLine }: ScrollRootOptions
) {
  const [state, setState] = useState<SectionProgress>({
    activeIndex: alwaysVisible ? 0 : -1,
    progress: 0,
    visible: alwaysVisible,
  });
  const idsKey = sectionIds.join(" ");

  useEffect(() => {
    const ids = idsKey.split(" ").filter(Boolean);
    const rootOptions = { scrollContainerId, activeLine };
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = measureSectionProgress(ids, contentId, alwaysVisible, rootOptions);
        setState((current) => (isSameProgress(current, next) ? current : next));
      });
    };
    update();
    const stopWatching = watchScrollRoot(rootOptions, update);
    return () => {
      cancelAnimationFrame(frame);
      stopWatching();
    };
  }, [idsKey, contentId, alwaysVisible, scrollContainerId, activeLine]);

  return state;
}

export { type SectionProgress, useSectionProgress };
