"use client";

import { useEffect } from "react";
import { cn } from "../../cn";
import { jumpToSection } from "./on-this-page/jump-to-section";
import type { ScrollRootOptions } from "./on-this-page/scroll-root";
import { type RailPlacement, SectionRail } from "./on-this-page/section-rail";
import { useActiveSection } from "./use-active-section";

type PageSection = { id: string; title: string; nested?: boolean };

type OnThisPageProps = ScrollRootOptions & {
  sections: PageSection[];
  title?: string;
  variant?: "list" | "rail";
  placement?: RailPlacement;
  contentId?: string;
  showReadingTime?: boolean;
};

function useScrollToHashSection(sectionIds: string[], pinSection: (id: string) => void) {
  const idsKey = sectionIds.join(" ");
  useEffect(() => {
    const hashId = decodeURIComponent(window.location.hash.slice(1));
    if (!hashId || !idsKey.split(" ").includes(hashId)) {
      return;
    }
    pinSection(hashId);
    document.getElementById(hashId)?.scrollIntoView();
  }, [idsKey, pinSection]);
}

type SectionListProps = ScrollRootOptions & { sections: PageSection[]; title: string };

function SectionList({ sections, title, ...rootOptions }: SectionListProps) {
  const sectionIds = sections.map((section) => section.id);
  const [activeId, pinSection] = useActiveSection(sectionIds, rootOptions);
  useScrollToHashSection(sectionIds, pinSection);

  return (
    <nav
      aria-label={title}
      data-slot="on-this-page"
      data-variant="list"
      className="-m-1 flex flex-col gap-2 p-1 text-sm"
    >
      <p className="flex h-6 items-center font-heading text-xs font-semibold text-foreground">
        {title}
      </p>
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          onClick={(event) =>
            jumpToSection(event, section.id, {
              scrollContainerId: rootOptions.scrollContainerId,
              onJump: pinSection,
            })
          }
          aria-current={activeId === section.id ? "location" : undefined}
          className={cn(
            "w-fit text-xs text-muted-foreground transition-colors locus-focus-ring hover:text-foreground",
            section.nested && "pl-4",
            activeId === section.id && "font-medium text-foreground"
          )}
        >
          {section.title}
        </a>
      ))}
    </nav>
  );
}

function OnThisPage({
  sections,
  title = "On this page",
  variant = "list",
  placement = "left",
  contentId,
  showReadingTime,
  scrollContainerId,
  activeLine,
}: OnThisPageProps) {
  const rootOptions = { scrollContainerId, activeLine };
  if (variant === "rail") {
    return (
      <SectionRail
        sections={sections}
        title={title}
        placement={placement}
        contentId={contentId}
        showReadingTime={showReadingTime}
        {...rootOptions}
      />
    );
  }
  return <SectionList sections={sections} title={title} {...rootOptions} />;
}

export { OnThisPage, type OnThisPageProps, type PageSection, type RailPlacement };
