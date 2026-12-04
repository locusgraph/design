"use client";

import * as React from "react";

function placeIndicator(group: HTMLElement, indicator: HTMLElement) {
  const chosen = group.querySelector<HTMLElement>(
    ':scope > [data-slot="toggle-group-item"][data-state="on"]'
  );
  if (!chosen) {
    indicator.style.opacity = "0";
    return;
  }
  indicator.style.opacity = "1";
  indicator.style.width = `${chosen.offsetWidth}px`;
  indicator.style.transform = `translateX(${chosen.offsetLeft}px)`;
}

function useSlidingIndicator(group: React.RefObject<HTMLDivElement | null>, active: boolean) {
  const indicator = React.useRef<HTMLSpanElement>(null);

  React.useLayoutEffect(() => {
    const root = group.current;
    const mark = indicator.current;
    if (!active || !root || !mark) return;
    placeIndicator(root, mark);
    const settle = requestAnimationFrame(() => {
      mark.dataset.ready = "";
    });
    const follow = () => placeIndicator(root, mark);
    const states = new MutationObserver(follow);
    states.observe(root, { subtree: true, attributes: true, attributeFilter: ["data-state"] });
    const sizes = new ResizeObserver(follow);
    sizes.observe(root);
    for (const item of root.children) sizes.observe(item);
    return () => {
      cancelAnimationFrame(settle);
      states.disconnect();
      sizes.disconnect();
    };
  }, [group, active]);

  return indicator;
}

function ToggleGroupIndicator({ indicatorRef }: { indicatorRef: React.Ref<HTMLSpanElement> }) {
  return (
    <span
      ref={indicatorRef}
      aria-hidden
      data-slot="toggle-group-indicator"
      className="pointer-events-none absolute top-[3px] bottom-[3px] left-0 -z-10 rounded-pill bg-foreground/10 opacity-0 data-ready:[transition:transform_240ms_var(--ease-in-out),width_240ms_var(--ease-in-out),opacity_150ms_var(--ease-out)] motion-reduce:transition-none"
    />
  );
}

export { ToggleGroupIndicator, useSlidingIndicator };
