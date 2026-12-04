"use client";

import type * as React from "react";
import { cn } from "../../cn";
import type { DropTarget, RowHandlers } from "./core/row-handlers";
import { gapOf, indentOf, sectionsOf } from "./model/blocks";
import type { WikiBlock, WikiGap, WikiPageRef, WikiPeer } from "./model/types";
import { WikiRow } from "./parts/wiki-row";

type WikiSectionsProps = {
  doc: WikiBlock[];
  hidden: Set<string>;
  numbers: Record<string, number>;
  handlers: RowHandlers;
  readOnly?: boolean;
  columns?: boolean;
  peers?: Record<string, WikiPeer[]>;
  dragId: string | null;
  dropTarget: DropTarget | null;
  pages: WikiPageRef[];
  pageHref: (id: string) => string;
  renderEmbed: (block: WikiBlock) => React.ReactNode;
};

function sectionGap(
  block: WikiBlock,
  previous: WikiBlock | undefined,
  opensSection: boolean,
  columns?: boolean
): WikiGap {
  if (previous) return gapOf(block, previous);
  if (!opensSection || columns) return "first";
  return block.type === "h2" ? "heading" : "block";
}

function WikiSections({
  doc,
  hidden,
  numbers,
  handlers,
  columns,
  dragId,
  dropTarget,
  pages,
  ...props
}: WikiSectionsProps) {
  const sole = doc.length === 1 && doc[0]?.type === "p" && !doc[0].html;
  return (
    <div
      data-columns={columns ? "" : undefined}
      className={cn(
        "flex flex-col",
        columns && "grid grid-cols-1 items-start gap-x-[3.5em] gap-y-[2.6em] md:grid-cols-2"
      )}
    >
      {sectionsOf(doc, hidden).map((section, sectionIndex) => (
        <section key={section.key} className={cn(columns && section.wide && "md:col-span-full")}>
          {section.items.map(({ block, index }, position) => (
            <WikiRow
              key={block.id}
              block={block}
              gap={sectionGap(block, section.items[position - 1]?.block, sectionIndex > 0, columns)}
              handlers={handlers}
              readOnly={props.readOnly}
              number={numbers[block.id]}
              sole={sole}
              peers={props.peers?.[block.id]}
              dragging={dragId === block.id}
              drop={dropTarget?.id === block.id ? dropTarget.position : undefined}
              emptyToggle={
                block.type === "toggle" &&
                !!block.open &&
                indentOf(doc[index + 1]) <= indentOf(block)
              }
              columns={columns}
              page={
                block.type === "link"
                  ? (pages.find((page) => page.id === block.pageId) ?? null)
                  : undefined
              }
              pageHref={props.pageHref}
              embed={block.type === "pages" ? props.renderEmbed(block) : undefined}
            />
          ))}
        </section>
      ))}
    </div>
  );
}

export { WikiSections };
