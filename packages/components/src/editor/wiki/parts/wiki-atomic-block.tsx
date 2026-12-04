"use client";

import type * as React from "react";
import { cn } from "../../../cn";
import type { RowHandlers } from "../core/row-handlers";
import type { WikiBlock, WikiPageRef } from "../model/types";
import { WikiVideoPlayer, WikiVideoPrompt } from "./wiki-video";

type WikiAtomicBlockProps = {
  block: WikiBlock;
  handlers: RowHandlers;
  readOnly?: boolean;
  page?: WikiPageRef | null;
  pageHref: (id: string) => string;
  embed?: React.ReactNode;
};

const linkClasses = cn(
  "-ml-1 inline-flex max-w-full items-center gap-[0.45em] rounded-sm px-1 py-[0.18em] font-medium text-foreground select-none locus-focus-ring",
  "transition-colors duration-150 ease-locus-out",
  `[@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/6 [@media(hover:hover)_and_(pointer:fine)]:[&:hover_[data-slot=wiki-link-title]]:decoration-current`
);

function PageLink({
  page,
  pageHref,
}: {
  page?: WikiPageRef | null;
  pageHref: (id: string) => string;
}) {
  if (!page) {
    return (
      <span contentEditable={false} className={cn(linkClasses, "text-faint")}>
        <span aria-hidden className="w-[1.25em] shrink-0 text-center">
          📄
        </span>
        <span className="truncate">Deleted page</span>
      </span>
    );
  }
  return (
    <a href={pageHref(page.id)} contentEditable={false} className={linkClasses}>
      <span aria-hidden className="w-[1.25em] shrink-0 text-center">
        {page.icon || "📄"}
      </span>
      <span
        data-slot="wiki-link-title"
        className="truncate underline decoration-foreground/20 underline-offset-[3px] transition-[text-decoration-color] duration-150"
      >
        {page.title || "Untitled"}
      </span>
    </a>
  );
}

function WikiAtomicBlock({
  block,
  handlers,
  readOnly,
  page,
  pageHref,
  embed,
}: WikiAtomicBlockProps) {
  if (block.type === "divider") {
    return <div role="separator" className="mx-0.5 my-[0.9rem] h-px flex-1 bg-border" />;
  }
  if (block.type === "link") return <PageLink page={page} pageHref={pageHref} />;
  if (block.type === "video") {
    return (
      <div contentEditable={false} className="min-w-0 flex-1 py-1">
        {block.video ? (
          <WikiVideoPlayer video={block.video} />
        ) : readOnly ? null : (
          <WikiVideoPrompt onEmbed={(video) => handlers.setVideo(block, video)} />
        )}
      </div>
    );
  }
  return (
    <div contentEditable={false} className="mt-1 mb-2 min-w-0 flex-1 select-none">
      {embed}
    </div>
  );
}

export { WikiAtomicBlock };
