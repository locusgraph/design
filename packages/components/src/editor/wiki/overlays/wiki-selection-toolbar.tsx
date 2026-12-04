"use client";

import type { Icon } from "@phosphor-icons/react";
import {
  TextB as BoldIcon,
  Code as CodeIcon,
  TextItalic as ItalicIcon,
  LinkSimple as LinkIcon,
  TextStrikethrough as StrikeIcon,
  TextUnderline as UnderlineIcon,
} from "@phosphor-icons/react/ssr";
import * as React from "react";
import { cn } from "../../../cn";
import { toggleInlineCode } from "../dom/inline-marks";
import { menuSurface, smallControl } from "../wiki-styles";
import { WikiLinkForm } from "./wiki-link-form";

type Anchor = { x: number; y: number };

const commands: { label: string; command: string; icon: Icon }[] = [
  { label: "Bold", command: "bold", icon: BoldIcon },
  { label: "Italic", command: "italic", icon: ItalicIcon },
  { label: "Underline", command: "underline", icon: UnderlineIcon },
  { label: "Strikethrough", command: "strikeThrough", icon: StrikeIcon },
];

function commandActive(command: string) {
  try {
    return document.queryCommandState(command);
  } catch {
    return false;
  }
}

function selectedTextHost() {
  const node = window.getSelection()?.anchorNode;
  const element = node instanceof HTMLElement ? node : node?.parentElement;
  return element?.closest<HTMLElement>("[data-slot=wiki-text]") ?? null;
}

function selectionAnchor(root: HTMLElement | null): Anchor | null {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount) return null;
  const range = selection.getRangeAt(0);
  const container = range.commonAncestorContainer;
  const element = container instanceof HTMLElement ? container : container.parentElement;
  const host = element?.closest<HTMLElement>("[data-slot=wiki-text]");
  if (!host || !root?.contains(host) || host.dataset.kind === "code") return null;
  const rect = range.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top };
}

const toolButton = cn(
  smallControl,
  "grid size-7 place-items-center text-muted-foreground aria-pressed:bg-foreground/10 aria-pressed:text-foreground"
);

function WikiSelectionToolbar({ root }: { root: React.RefObject<HTMLDivElement | null> }) {
  const [anchor, setAnchor] = React.useState<Anchor | null>(null);
  const [linking, setLinking] = React.useState(false);
  const [savedRange, setSavedRange] = React.useState<Range | null>(null);
  const linkingRef = React.useRef(false);

  React.useEffect(() => {
    linkingRef.current = linking;
  }, [linking]);

  React.useEffect(() => {
    const follow = () => {
      if (!linkingRef.current) setAnchor(selectionAnchor(root.current));
    };
    document.addEventListener("selectionchange", follow);
    return () => document.removeEventListener("selectionchange", follow);
  }, [root]);

  if (!anchor) return null;

  const close = () => {
    setLinking(false);
    setAnchor(null);
  };

  return (
    <div
      role="toolbar"
      aria-label="Text formatting"
      data-slot="wiki-selection-toolbar"
      style={{ left: anchor.x, top: anchor.y }}
      onMouseDown={(event) => {
        if (!(event.target instanceof HTMLInputElement)) event.preventDefault();
      }}
      className={cn(
        menuSurface,
        "fixed flex -translate-x-1/2 -translate-y-[calc(100%+8px)] items-center gap-px p-0.5 transition-opacity duration-150 ease-locus-out starting:opacity-0 motion-reduce:transition-none"
      )}
    >
      {linking ? (
        <WikiLinkForm range={savedRange} onDone={close} />
      ) : (
        <>
          {commands.map(({ label, command, icon: CommandIcon }) => (
            <button
              key={command}
              type="button"
              aria-label={label}
              aria-pressed={commandActive(command)}
              onClick={() => document.execCommand(command)}
              className={toolButton}
            >
              <CommandIcon weight="bold" aria-hidden className="size-4" />
            </button>
          ))}
          <button
            type="button"
            aria-label="Inline code"
            onClick={() => {
              const host = selectedTextHost();
              if (host) toggleInlineCode(host);
            }}
            className={toolButton}
          >
            <CodeIcon weight="bold" aria-hidden className="size-4" />
          </button>
          <span aria-hidden className="mx-0.5 h-4 w-px bg-border" />
          <button
            type="button"
            aria-label="Link"
            onClick={() => {
              const selection = window.getSelection();
              setSavedRange(selection?.rangeCount ? selection.getRangeAt(0).cloneRange() : null);
              setLinking(true);
            }}
            className={toolButton}
          >
            <LinkIcon weight="bold" aria-hidden className="size-4" />
          </button>
        </>
      )}
    </div>
  );
}

export { WikiSelectionToolbar };
