import type * as React from "react";

function isPlainLeftClick(event: React.MouseEvent) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function scrollContainerToSection(container: HTMLElement, section: HTMLElement) {
  const offset = section.getBoundingClientRect().top - container.getBoundingClientRect().top;
  container.scrollTo({ top: container.scrollTop + offset, behavior: "smooth" });
}

function jumpToSection(
  event: React.MouseEvent,
  id: string,
  { scrollContainerId, onJump }: { scrollContainerId?: string; onJump?: (id: string) => void } = {}
) {
  if (!isPlainLeftClick(event)) {
    return;
  }
  event.preventDefault();
  onJump?.(id);
  const section = document.getElementById(id);
  const container = scrollContainerId ? document.getElementById(scrollContainerId) : null;
  if (section && container) {
    scrollContainerToSection(container, section);
    return;
  }
  section?.scrollIntoView({ behavior: "smooth" });
  history.replaceState(history.state, "", `#${id}`);
}

export { jumpToSection };
