"use client";

import type * as React from "react";
import { cn } from "../../../cn";

const tint = (token: string, amount: number) =>
  `color-mix(in oklab, var(--color-${token}) ${amount}%, var(--color-background))`;

const wikiCovers = {
  interactive: `linear-gradient(120deg, ${tint("interactive", 55)}, ${tint("memory", 35)})`,
  memory: `linear-gradient(135deg, ${tint("memory", 60)}, ${tint("interactive", 25)})`,
  good: `linear-gradient(120deg, ${tint("good", 45)}, ${tint("interactive", 20)})`,
  warn: `linear-gradient(120deg, ${tint("warn", 50)}, ${tint("destructive", 25)})`,
  dusk: `linear-gradient(135deg, ${tint("foreground", 70)}, ${tint("memory", 40)})`,
  paper: `linear-gradient(180deg, ${tint("foreground", 8)}, ${tint("foreground", 16)})`,
} as const;

type WikiCoverName = keyof typeof wikiCovers;

const coverNames = Object.keys(wikiCovers) as WikiCoverName[];

function coverBackground(cover: string) {
  return cover in wikiCovers ? wikiCovers[cover as WikiCoverName] : cover;
}

function nextCover(cover: string) {
  const index = coverNames.indexOf(cover as WikiCoverName);
  return coverNames[(index + 1) % coverNames.length] ?? "interactive";
}

const coverAction = cn(
  "rounded-sm bg-background/85 px-2 py-1 text-xs text-foreground backdrop-blur-sm transition-[background-color,scale] duration-150 ease-locus-out active:scale-[0.97] motion-reduce:active:scale-100 locus-focus-ring",
  `[@media(hover:hover)_and_(pointer:fine)]:hover:bg-background`
);

type WikiPageCoverProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  cover: string;
  readOnly?: boolean;
  onCoverChange?: (cover: string | null) => void;
};

function WikiPageCover({
  cover,
  readOnly,
  onCoverChange,
  className,
  style,
  ...props
}: WikiPageCoverProps) {
  return (
    <div
      data-slot="wiki-page-cover"
      style={{ background: coverBackground(cover), ...style }}
      className={cn("group/cover relative h-[clamp(7rem,22vh,12.5rem)] w-full", className)}
      {...props}
    >
      {readOnly || !onCoverChange ? null : (
        <div
          className={cn(
            "absolute right-4 bottom-3 flex gap-1.5 opacity-0 transition-opacity duration-150 ease-locus-out focus-within:opacity-100 pointer-coarse:opacity-100",
            `[@media(hover:hover)_and_(pointer:fine)]:group-hover/cover:opacity-100`
          )}
        >
          <button
            type="button"
            className={coverAction}
            onClick={() => onCoverChange(nextCover(cover))}
          >
            Change cover
          </button>
          <button type="button" className={coverAction} onClick={() => onCoverChange(null)}>
            Remove
          </button>
        </div>
      )}
    </div>
  );
}

export { coverBackground, nextCover, type WikiCoverName, WikiPageCover, wikiCovers };
