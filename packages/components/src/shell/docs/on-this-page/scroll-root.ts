const DEFAULT_ACTIVE_LINE_PX = 120;
const SCROLL_END_SLACK_PX = 2;

type ScrollRootOptions = { scrollContainerId?: string; activeLine?: number };

type ScrollRoot = {
  target: HTMLElement | Window;
  activeLineY: number;
  isScrolledToEnd: boolean;
};

function windowScrollRoot(activeLine: number): ScrollRoot {
  const pageHeight = document.documentElement.scrollHeight;
  const canScroll = pageHeight > window.innerHeight + SCROLL_END_SLACK_PX;
  return {
    target: window,
    activeLineY: activeLine,
    isScrolledToEnd:
      canScroll && window.innerHeight + window.scrollY >= pageHeight - SCROLL_END_SLACK_PX,
  };
}

function containerScrollRoot(container: HTMLElement, activeLine: number): ScrollRoot {
  const canScroll = container.scrollHeight > container.clientHeight + SCROLL_END_SLACK_PX;
  return {
    target: container,
    activeLineY: container.getBoundingClientRect().top + activeLine,
    isScrolledToEnd:
      canScroll &&
      container.scrollTop + container.clientHeight >= container.scrollHeight - SCROLL_END_SLACK_PX,
  };
}

function readScrollRoot({ scrollContainerId, activeLine }: ScrollRootOptions): ScrollRoot {
  const line = activeLine ?? DEFAULT_ACTIVE_LINE_PX;
  const container = scrollContainerId ? document.getElementById(scrollContainerId) : null;
  return container ? containerScrollRoot(container, line) : windowScrollRoot(line);
}

function watchScrollRoot(options: ScrollRootOptions, onChange: () => void) {
  const { target } = readScrollRoot(options);
  target.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    target.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

export { readScrollRoot, type ScrollRootOptions, watchScrollRoot };
