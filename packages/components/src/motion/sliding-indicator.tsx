"use client";

import * as React from "react";
import { cn } from "../cn";

function placeIndicator(group: HTMLElement, indicator: HTMLElement, selector: string) {
  const chosen = group.querySelector<HTMLElement>(selector);
  if (!chosen) {
    indicator.style.opacity = "0";
    return;
  }
  indicator.style.opacity = "1";
  indicator.style.width = `${chosen.offsetWidth}px`;
  indicator.style.height = `${chosen.offsetHeight}px`;
  indicator.style.transform = `translate(${chosen.offsetLeft}px, ${chosen.offsetTop}px)`;
}

function useSlidingIndicator(
  group: React.RefObject<HTMLElement | null>,
  selector: string,
  active: boolean
) {
  const indicator = React.useRef<HTMLSpanElement>(null);

  React.useLayoutEffect(() => {
    const root = group.current;
    const mark = indicator.current;
    if (!active || !root || !mark) return;
    placeIndicator(root, mark, selector);
    const settle = requestAnimationFrame(() => {
      mark.dataset.ready = "";
    });
    const follow = () => placeIndicator(root, mark, selector);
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
  }, [group, selector, active]);

  return indicator;
}

function SlidingIndicator({
  indicatorRef,
  className,
}: {
  indicatorRef: React.Ref<HTMLSpanElement>;
  className?: string;
}) {
  return (
    <span
      ref={indicatorRef}
      aria-hidden
      data-slot="sliding-indicator"
      className={cn(
        "pointer-events-none absolute top-0 left-0 -z-10 rounded-pill bg-foreground/10 opacity-0 data-ready:[transition:transform_240ms_var(--ease-locus-in-out),width_240ms_var(--ease-locus-in-out),height_240ms_var(--ease-locus-in-out),opacity_150ms_var(--ease-locus-out)] motion-reduce:transition-none",
        className
      )}
    />
  );
}

export { SlidingIndicator, useSlidingIndicator };
