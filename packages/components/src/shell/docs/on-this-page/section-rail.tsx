"use client";

import { useState } from "react";
import { cn } from "../../../cn";
import { jumpToSection } from "./jump-to-section";
import { RailCaption } from "./rail-caption";
import type { ScrollRootOptions } from "./scroll-root";
import { useSectionProgress } from "./use-section-progress";

type RailPlacement = "left" | "right" | "inline";

type RailSection = { id: string; title: string };

type SectionRailProps = ScrollRootOptions & {
  sections: RailSection[];
  title: string;
  placement: RailPlacement;
  contentId?: string;
  showReadingTime?: boolean;
};

type SegmentState = "done" | "active" | "upcoming";

function segmentState(index: number, activeIndex: number): SegmentState {
  if (index < activeIndex) {
    return "done";
  }
  return index === activeIndex ? "active" : "upcoming";
}

function segmentFill(state: SegmentState, progress: number) {
  if (state === "done") {
    return 1;
  }
  return state === "active" ? progress : 0;
}

function SectionRail({
  sections,
  title,
  placement,
  contentId,
  showReadingTime = true,
  ...rootOptions
}: SectionRailProps) {
  const sectionIds = sections.map((section) => section.id);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const { activeIndex, progress, visible, minutesLeft, totalMinutes, readFraction } =
    useSectionProgress(sectionIds, contentId, placement === "inline", rootOptions);
  const isFixed = placement !== "inline";

  return (
    <nav
      aria-label={title}
      inert={!visible}
      data-slot="on-this-page"
      data-variant="rail"
      data-placement={placement}
      data-visible={visible}
      className={cn(
        "pointer-events-none z-30 flex w-[170px] items-start gap-[12px] transition-[opacity,translate] duration-220 ease-[ease-locus-out] motion-reduce:transition-opacity",
        isFixed && "fixed top-[calc(50%-64px)] -translate-y-1/2",
        placement === "left" && "left-[20px]",
        placement === "right" && "right-[20px] flex-row-reverse text-right",
        !visible && "opacity-0",
        !visible && placement === "left" && "-translate-x-[8px] motion-reduce:translate-x-0",
        !visible && placement === "right" && "translate-x-[8px] motion-reduce:translate-x-0"
      )}
    >
      <ol className="pointer-events-auto flex w-[4px] flex-col gap-[4px]">
        {sections.map((section, index) => {
          const state = segmentState(index, activeIndex);
          return (
            <li key={section.id} className="flex">
              <a
                href={`#${section.id}`}
                aria-label={section.title}
                aria-current={state === "active" ? "location" : undefined}
                data-state={state}
                onClick={(event) => jumpToSection(event, section.id, rootOptions)}
                onPointerEnter={() => setPreviewIndex(index)}
                onPointerLeave={() => setPreviewIndex(null)}
                onFocus={() => setPreviewIndex(index)}
                onBlur={() => setPreviewIndex(null)}
                className="group/pill -mx-[8px] flex px-[8px] locus-focus-ring"
              >
                <span className="relative block h-[18px] w-[4px] overflow-hidden rounded-pill bg-foreground/15 transition-[scale,background-color] duration-150 ease-locus-out group-hover/pill:scale-x-150 group-hover/pill:bg-foreground/30 group-focus-visible/pill:scale-x-150 group-active/pill:scale-y-90 motion-reduce:scale-100">
                  <span
                    className={cn(
                      "absolute inset-0 origin-top [transition:scale_120ms_linear,background-color_200ms_ease-out]",
                      state === "done" ? "bg-foreground/70" : "bg-foreground"
                    )}
                    style={{ scale: `1 ${segmentFill(state, progress)}` }}
                  />
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      <RailCaption
        sections={sections}
        shownIndex={previewIndex ?? activeIndex}
        isPreview={previewIndex !== null && previewIndex !== activeIndex}
        minutesLeft={minutesLeft}
        totalMinutes={totalMinutes}
        readFraction={readFraction}
        showReadingTime={showReadingTime}
      />
    </nav>
  );
}

export { type RailPlacement, SectionRail };
