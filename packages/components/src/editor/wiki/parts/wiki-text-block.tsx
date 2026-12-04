"use client";

import { Check as CheckIcon, Copy as CopyIcon } from "@phosphor-icons/react/ssr";
import * as React from "react";
import { cn } from "../../../cn";
import type { RowHandlers } from "../core/row-handlers";
import { isEmptyElement } from "../dom/inline-marks";
import { kindOf, wikiPlaceholders } from "../model/kinds";
import type { WikiBlock } from "../model/types";
import { placeholderClasses, smallControl, textClasses } from "../wiki-styles";

type WikiTextBlockProps = {
  block: WikiBlock;
  handlers: RowHandlers;
  readOnly?: boolean;
  sole: boolean;
};

const soleHint = "Write something, or type '/' for commands…";

function CodeCopy({ source }: { source: React.RefObject<HTMLDivElement | null> }) {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return;
    const reset = window.setTimeout(() => setCopied(false), 1400);
    return () => window.clearTimeout(reset);
  }, [copied]);
  return (
    <button
      type="button"
      contentEditable={false}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => {
        navigator.clipboard?.writeText(source.current?.textContent ?? "");
        setCopied(true);
      }}
      className={cn(
        smallControl,
        "absolute top-1.5 right-2 flex items-center gap-1 px-2 py-0.5 text-xs text-muted-foreground opacity-0 focus-visible:opacity-100 pointer-coarse:opacity-70",
        `[@media(hover:hover)_and_(pointer:fine)]:group-hover/row:opacity-100`
      )}
    >
      {copied ? (
        <CheckIcon weight="bold" aria-hidden className="size-3.5" />
      ) : (
        <CopyIcon weight="bold" aria-hidden className="size-3.5" />
      )}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function WikiTextBlock({ block, handlers, readOnly, sole }: WikiTextBlockProps) {
  const element = React.useRef<HTMLDivElement>(null);
  const written = React.useRef<string | null>(null);

  React.useLayoutEffect(() => {
    const node = element.current;
    if (!node) return;
    if (written.current !== block.html) {
      if (node.innerHTML !== block.html) node.innerHTML = block.html;
      written.current = block.html;
    }
    node.dataset.empty = String(isEmptyElement(node));
  }, [block.html]);

  const setElement = (node: HTMLDivElement | null) => {
    element.current = node;
    handlers.register(block.id, node);
  };

  return (
    <>
      <div
        ref={setElement}
        role="textbox"
        aria-multiline
        aria-label={`${kindOf(block.type)?.label ?? "Text"} block`}
        contentEditable={!readOnly}
        suppressContentEditableWarning
        spellCheck
        data-slot="wiki-text"
        data-kind={block.type}
        data-placeholder={block.placeholder ?? (sole ? soleHint : wikiPlaceholders[block.type])}
        data-hint={block.placeholder ? "" : undefined}
        data-sole={sole ? "" : undefined}
        data-checked={block.type === "todo" && block.checked ? "" : undefined}
        onInput={(event) => {
          written.current = event.currentTarget.innerHTML;
          handlers.input(block, event.currentTarget, event);
        }}
        onKeyDown={(event) => handlers.keyDown(block, event.currentTarget, event)}
        onPaste={(event) => handlers.paste(block, event.currentTarget, event)}
        onFocus={() => handlers.focus(block)}
        onBlur={() => handlers.blur()}
        className={cn(
          "relative min-w-0 flex-1 px-0.5 py-[3px] wrap-break-word whitespace-pre-wrap caret-foreground outline-none",
          placeholderClasses,
          textClasses[block.type]
        )}
      />
      {block.type === "code" ? <CodeCopy source={element} /> : null}
    </>
  );
}

export { WikiTextBlock };
