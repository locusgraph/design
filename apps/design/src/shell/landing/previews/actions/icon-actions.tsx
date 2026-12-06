import {
  BookmarkSimple as BookmarkIcon,
  Check as CheckIcon,
  Heart as HeartIcon,
  Link as LinkIcon,
} from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { useEffect, useRef, useState } from "react";

const actionPill =
  "icon-action flex h-9 items-center gap-1.5 rounded-pill bg-background/80 border border-border px-3 text-xs text-muted-foreground locus-focus-ring";

function SwapIcon({
  on,
  off,
  active,
}: {
  on: React.ReactNode;
  off: React.ReactNode;
  active: boolean;
}) {
  return (
    <span className="icon-swap grid size-4" data-active={active || undefined}>
      {off}
      {on}
    </span>
  );
}

function SwapLabel({ on, off, active }: { on: string; off: string; active: boolean }) {
  return (
    <span className="icon-label grid" data-active={active || undefined}>
      <span aria-hidden={active}>{off}</span>
      <span aria-hidden={!active}>{on}</span>
    </span>
  );
}

function LikeAction() {
  const [liked, setLiked] = useState(false);
  const count = 128 + (liked ? 1 : 0);
  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? "Unlike" : "Like"}
      onClick={() => setLiked((value) => !value)}
      className={`${actionPill} icon-like`}
    >
      <SwapIcon
        active={liked}
        off={<HeartIcon weight="bold" aria-hidden className="size-4" />}
        on={<HeartIcon weight="fill" aria-hidden className="size-4 text-[#e5484d]" />}
      />
      <span key={count} data-dir={liked ? "up" : "down"} className="icon-count tabular-nums">
        {count}
      </span>
    </button>
  );
}

function SaveAction() {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => setSaved((value) => !value)}
      className={actionPill}
    >
      <SwapIcon
        active={saved}
        off={<BookmarkIcon weight="bold" aria-hidden className="size-4" />}
        on={<BookmarkIcon weight="fill" aria-hidden className="size-4 text-[var(--brand-brush)]" />}
      />
      <SwapLabel active={saved} off="Save" on="Saved" />
    </button>
  );
}

function CopyAction() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText("https://design.locusgraph.com");
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button type="button" onClick={copy} className={actionPill}>
      <SwapIcon
        active={copied}
        off={<LinkIcon weight="bold" aria-hidden className="size-4" />}
        on={<CheckIcon weight="bold" aria-hidden className="size-4 text-good" />}
      />
      <SwapLabel active={copied} off="Copy link" on="Copied" />
    </button>
  );
}

export function IconActions() {
  return (
    <div className="flex flex-wrap items-center justify-start gap-2 sm:justify-center">
      <LikeAction />
      <SaveAction />
      <CopyAction />
    </div>
  );
}
