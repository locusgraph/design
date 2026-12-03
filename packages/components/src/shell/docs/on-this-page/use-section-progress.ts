"use client";

import { useEffect, useState } from "react";
import { readScrollRoot, type ScrollRootOptions, watchScrollRoot } from "./scroll-root";

const WORDS_PER_MINUTE = 230;

type SectionProgress = {
  activeIndex: number;
  progress: number;
  visible: boolean;
  minutesLeft: number;
  totalMinutes: number;
  readFraction: number;
};

function contentElement(sectionIds: string[], contentId?: string) {
  if (contentId) {
    return document.getElementById(contentId);
  }
  const firstHeading = document.getElementById(sectionIds[0] ?? "");
  return firstHeading?.closest("article") ?? firstHeading?.parentElement ?? null;
}

function clampUnit(value: number) {
  return Math.min(1, Math.max(0, value));
}

function readingMinutes(element: Element | null) {
  const words = element?.textContent?.trim().split(/\s+/).filter(Boolean).length ?? 0;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function readFractionAt(content: DOMRect | undefined, activeLineY: number) {
  if (!content) {
    return 0;
  }
  const read = clampUnit((activeLineY - content.top) / Math.max(1, content.height));
  return Math.round(read * 200) / 200;
}

function minutesLeftFor(readFraction: number, totalMinutes: number) {
  return Math.max(1, Math.ceil(totalMinutes * (1 - readFraction)));
}

function measureSectionProgress(
  sectionIds: string[],
  contentId: string | undefined,
  alwaysVisible: boolean,
  rootOptions: ScrollRootOptions,
  totalMinutes: number
): SectionProgress {
  const { activeLineY, isScrolledToEnd } = readScrollRoot(rootOptions);
  const tops = sectionIds.map(
    (id) => document.getElementById(id)?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY
  );
  const content = contentElement(sectionIds, contentId)?.getBoundingClientRect();
  const contentBottom = content?.bottom ?? Number.POSITIVE_INFINITY;
  const readFraction = readFractionAt(content, activeLineY);
  const minutesLeft = minutesLeftFor(readFraction, totalMinutes);
  const passedCount = tops.filter((top) => top <= activeLineY).length;
  if (alwaysVisible && isScrolledToEnd) {
    return {
      activeIndex: sectionIds.length - 1,
      progress: 1,
      visible: true,
      minutesLeft: 1,
      totalMinutes,
      readFraction: 1,
    };
  }
  const activeIndex = alwaysVisible ? Math.max(0, passedCount - 1) : passedCount - 1;
  const sectionTop = tops[activeIndex] ?? 0;
  const sectionEnd = tops[activeIndex + 1] ?? contentBottom;
  const span = Math.max(1, sectionEnd - sectionTop);
  return {
    activeIndex,
    progress: Math.round(clampUnit((activeLineY - sectionTop) / span) * 1000) / 1000,
    visible: alwaysVisible || (activeIndex >= 0 && contentBottom > activeLineY),
    minutesLeft,
    totalMinutes,
    readFraction,
  };
}

function isSameProgress(current: SectionProgress, next: SectionProgress) {
  return (
    current.activeIndex === next.activeIndex &&
    current.progress === next.progress &&
    current.visible === next.visible &&
    current.minutesLeft === next.minutesLeft &&
    current.totalMinutes === next.totalMinutes &&
    current.readFraction === next.readFraction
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
    minutesLeft: 1,
    totalMinutes: 1,
    readFraction: 0,
  });
  const idsKey = sectionIds.join(" ");

  useEffect(() => {
    const ids = idsKey.split(" ").filter(Boolean);
    const rootOptions = { scrollContainerId, activeLine };
    let totalMinutes = readingMinutes(contentElement(ids, contentId));
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = measureSectionProgress(
          ids,
          contentId,
          alwaysVisible,
          rootOptions,
          totalMinutes
        );
        setState((current) => (isSameProgress(current, next) ? current : next));
      });
    };
    const recount = () => {
      totalMinutes = readingMinutes(contentElement(ids, contentId));
      update();
    };
    update();
    const stopWatching = watchScrollRoot(rootOptions, update);
    window.addEventListener("resize", recount);
    return () => {
      cancelAnimationFrame(frame);
      stopWatching();
      window.removeEventListener("resize", recount);
    };
  }, [idsKey, contentId, alwaysVisible, scrollContainerId, activeLine]);

  return state;
}

export { type SectionProgress, useSectionProgress };
