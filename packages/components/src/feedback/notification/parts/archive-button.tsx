"use client";

import * as React from "react";
import { Button } from "../../../action/button";
import { cn } from "../../../cn";

const handOffMs = 520;

const inViewBox = "[transform-box:view-box]";

function ArchiveGlyph() {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={24}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn(
        "overflow-visible",
        inViewBox,
        "origin-center in-data-archiving:animate-[locus-archive-settle_560ms_ease-out_both]"
      )}
    >
      <rect
        x="104"
        y="52"
        width="48"
        height="40"
        rx="6"
        fill="currentColor"
        stroke="none"
        className={cn(
          inViewBox,
          "opacity-0 in-data-archiving:animate-[locus-archive-paper_560ms_both]"
        )}
      />
      <path
        d="M48 96v104a8 8 0 0 0 8 8h144a8 8 0 0 0 8-8V96"
        className={cn(
          inViewBox,
          "fill-transparent in-data-archiving:animate-[locus-archive-fill_560ms_ease_both]"
        )}
      />
      <path
        d="M104 140h48"
        className={cn(
          inViewBox,
          "in-data-archiving:animate-[locus-archive-handle_560ms_ease_both]"
        )}
      />
      <rect
        x="32"
        y="56"
        width="192"
        height="40"
        rx="8"
        className={cn(
          inViewBox,
          "origin-[224px_96px] fill-popover transition-[rotate,translate] duration-200 ease-(--ease-locus-out) motion-reduce:transition-none",
          "[@media(hover:hover)_and_(pointer:fine)]:group-hover/archive:-translate-y-[10px] [@media(hover:hover)_and_(pointer:fine)]:group-hover/archive:-rotate-6",
          "in-data-archiving:animate-[locus-archive-lid_560ms_both,locus-archive-ink_560ms_ease_both] motion-reduce:group-hover/archive:translate-y-0 motion-reduce:group-hover/archive:rotate-0"
        )}
      />
    </svg>
  );
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type ArchiveButtonProps = {
  label?: string;
  onArchive: () => void;
  className?: string;
};

function ArchiveButton({ label = "Mark done", onArchive, className }: ArchiveButtonProps) {
  const [archiving, setArchiving] = React.useState(false);
  const latestOnArchive = React.useRef(onArchive);

  React.useEffect(() => {
    latestOnArchive.current = onArchive;
  });

  React.useEffect(() => {
    if (!archiving) return;
    const delay = prefersReducedMotion() ? 0 : handOffMs;
    const handOff = window.setTimeout(() => latestOnArchive.current(), delay);
    return () => window.clearTimeout(handOff);
  }, [archiving]);

  return (
    <Button
      variant="ghost"
      size="icon-xs"
      aria-label={label}
      data-archiving={archiving ? "" : undefined}
      aria-disabled={archiving || undefined}
      onClick={() => setArchiving(true)}
      className={cn(
        "group/archive text-muted-foreground hover:text-foreground data-archiving:pointer-events-none data-archiving:text-foreground",
        className
      )}
    >
      <ArchiveGlyph />
    </Button>
  );
}

export { ArchiveButton, ArchiveGlyph };
