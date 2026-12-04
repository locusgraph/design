"use client";

import type * as React from "react";
import { cn } from "../../../cn";
import type { DropTarget, RowHandlers } from "../core/row-handlers";
import { indentOf } from "../model/blocks";
import { atomicTypes } from "../model/kinds";
import type { WikiBlock, WikiGap, WikiPageRef, WikiPeer } from "../model/types";
import { WikiGutter } from "../overlays/wiki-gutter";
import { bodyClasses, gapClass } from "../wiki-styles";
import { WikiAtomicBlock } from "./wiki-atomic-block";
import { WikiRowMarker } from "./wiki-row-marker";
import { WikiTextBlock } from "./wiki-text-block";

type WikiRowProps = {
  block: WikiBlock;
  gap: WikiGap;
  handlers: RowHandlers;
  readOnly?: boolean;
  number?: number;
  sole: boolean;
  peers?: WikiPeer[];
  dragging: boolean;
  drop?: DropTarget["position"];
  emptyToggle: boolean;
  columns?: boolean;
  page?: WikiPageRef | null;
  pageHref: (id: string) => string;
  embed?: React.ReactNode;
};

const dropBefore =
  "before:pointer-events-none before:absolute before:inset-x-0 before:-top-0.5 before:h-[3px] before:rounded-pill before:bg-interactive/60 before:content-['']";
const dropAfter =
  "after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:rounded-pill after:bg-interactive/60 after:content-['']";

function PeerMarker({ peers }: { peers: WikiPeer[] }) {
  const first = peers[0];
  if (!first) return null;
  return (
    <span
      aria-label={`${peers.map((peer) => peer.name).join(", ")} editing here`}
      className="absolute inset-y-1 -left-2.5 w-0.5 rounded-pill"
      style={{ background: first.color }}
    >
      <span
        className="absolute -top-[1.1rem] left-0 rounded-xs rounded-bl-none px-1.5 text-[0.65rem] leading-[1.1rem] font-semibold whitespace-nowrap text-white"
        style={{ background: first.color }}
      >
        {first.name.split(" ")[0]}
      </span>
    </span>
  );
}

function WikiRow(props: WikiRowProps) {
  const { block, handlers, readOnly, drop, dragging, peers, emptyToggle } = props;
  const indent = indentOf(block);
  const atomic = atomicTypes.includes(block.type);
  return (
    <>
      <div
        data-slot="wiki-block"
        data-type={block.type}
        data-dragging={dragging ? "" : undefined}
        onDragOver={(event) => handlers.dragOver(block, event)}
        onDrop={(event) => handlers.drop(event)}
        style={indent ? { marginLeft: `${indent * 1.6}rem` } : undefined}
        className={cn(
          "group/row relative flex items-start rounded-xs transition-opacity duration-150 data-dragging:opacity-40",
          gapClass(props.gap, block.type),
          props.columns && block.type === "h2" && "border-b pb-[0.3em]",
          drop === "before" && dropBefore,
          drop === "after" && dropAfter
        )}
      >
        {readOnly ? null : <WikiGutter block={block} handlers={handlers} columns={props.columns} />}
        {atomic ? (
          <WikiAtomicBlock
            block={block}
            handlers={handlers}
            readOnly={readOnly}
            page={props.page}
            pageHref={props.pageHref}
            embed={props.embed}
          />
        ) : (
          <div
            className={cn(
              "relative flex min-w-0 flex-1 items-start gap-1",
              bodyClasses[block.type]
            )}
          >
            <WikiRowMarker
              block={block}
              handlers={handlers}
              number={props.number}
              readOnly={readOnly}
            />
            <WikiTextBlock
              block={block}
              handlers={handlers}
              readOnly={readOnly}
              sole={props.sole}
            />
          </div>
        )}
        {peers?.length ? <PeerMarker peers={peers} /> : null}
      </div>
      {emptyToggle && !readOnly ? (
        <button
          type="button"
          onClick={() => handlers.addChild(block)}
          style={{ marginLeft: `${(indent + 1) * 1.6 + 1.6}rem` }}
          className={cn(
            "block px-0.5 py-[3px] text-left text-[0.95em] text-faint transition-colors duration-150 ease-out locus-focus-ring",
            `[@media(hover:hover)_and_(pointer:fine)]:hover:text-muted-foreground`
          )}
        >
          Empty toggle. Click to add a block inside.
        </button>
      ) : null}
    </>
  );
}

export { WikiRow, type WikiRowProps };
