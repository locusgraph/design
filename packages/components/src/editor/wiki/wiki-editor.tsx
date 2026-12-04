"use client";

import * as React from "react";
import { cn } from "../../cn";
import type { WikiHandlerContext } from "./core/handler-context";
import { chooseMenuItem } from "./core/menu/choose-menu-item";
import { menuItemsFor } from "./core/menu/menu-items";
import { useInlineMenu } from "./core/menu/use-inline-menu";
import { patchBlock } from "./core/operations";
import { createRowHandlers, type DropTarget } from "./core/row-handlers";
import { useWikiDocument, type WikiDocumentOptions } from "./core/use-wiki-document";
import { setCaret } from "./dom/caret";
import { createBlock, indentOf, outlineOf } from "./model/blocks";
import { isMentionKind } from "./model/html";
import type { WikiBlock, WikiMentionKind, WikiPageRef, WikiPeer, WikiPerson } from "./model/types";
import { WikiInlineMenu } from "./overlays/wiki-inline-menu";
import { WikiSelectionToolbar } from "./overlays/wiki-selection-toolbar";
import { WikiSections } from "./wiki-sections";
import { inlineClasses } from "./wiki-styles";

type WikiEditorApi = { focusStart: () => void };

type WikiEditorProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> &
  WikiDocumentOptions & {
    readOnly?: boolean;
    columns?: boolean;
    people?: WikiPerson[];
    pages?: WikiPageRef[];
    peers?: Record<string, WikiPeer[]>;
    pageHref?: (id: string) => string;
    onMentionClick?: (kind: WikiMentionKind, id: string) => void;
    onActiveBlockChange?: (id: string | null) => void;
    onExitTop?: () => void;
    renderPageList?: (
      block: WikiBlock,
      update: (patch: Partial<WikiBlock>) => void
    ) => React.ReactNode;
    apiRef?: React.Ref<WikiEditorApi>;
  };

const noPeople: WikiPerson[] = [];
const noPages: WikiPageRef[] = [];
const hashHref = (id: string) => `#${id}`;

function WikiEditor({
  value,
  defaultValue,
  onValueChange,
  readOnly,
  columns,
  people = noPeople,
  pages = noPages,
  peers,
  pageHref = hashHref,
  onMentionClick,
  onActiveBlockChange,
  onExitTop,
  renderPageList,
  apiRef,
  className,
  ...props
}: WikiEditorProps) {
  const { doc, store } = useWikiDocument({ value, defaultValue, onValueChange });
  const root = React.useRef<HTMLDivElement>(null);
  const lookup = { people, pages };
  const menu = useInlineMenu(lookup);
  const [dragId, setDragId] = React.useState<string | null>(null);
  const [dropTarget, setDropTarget] = React.useState<DropTarget | null>(null);
  const { hidden, numbers } = React.useMemo(() => outlineOf(doc), [doc]);
  const context: WikiHandlerContext = { store, menu, lookup, hidden, onExitTop };
  const handlers = createRowHandlers(
    context,
    { dragId, setDragId, dropTarget, setDropTarget },
    onActiveBlockChange
  );
  const items = menuItemsFor(menu.menu, lookup);

  React.useImperativeHandle(apiRef, () => ({
    focusStart: () => {
      const first = store.docRef.current[0];
      const element = first ? store.elements.current.get(first.id) : undefined;
      if (element) setCaret(element, "start");
    },
  }));

  const focusTail = () => {
    const last = store.docRef.current.at(-1);
    const element = last ? store.elements.current.get(last.id) : undefined;
    if (last?.type === "p" && !last.html && indentOf(last) === 0 && element) {
      setCaret(element, "end");
      return;
    }
    const added = createBlock();
    store.commit([...store.docRef.current, added], {
      structural: true,
      focus: { id: added.id, at: "start" },
    });
  };

  const followLink = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const mention = target.closest<HTMLElement>("[data-mention]");
    if (mention && isMentionKind(mention.dataset.mention)) {
      event.preventDefault();
      onMentionClick?.(mention.dataset.mention, mention.dataset.id ?? "");
      return;
    }
    const anchor = target.closest("a");
    const inText = anchor?.closest("[data-slot=wiki-text]");
    if (anchor && inText && (readOnly || event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      window.open(anchor.href, "_blank", "noopener");
    }
  };

  return (
    <div
      ref={root}
      data-slot="wiki-editor"
      data-readonly={readOnly ? "" : undefined}
      onClick={followLink}
      className={cn(
        "group/wiki relative pb-8 leading-[1.55] text-foreground",
        inlineClasses,
        className
      )}
      {...props}
    >
      <WikiSections
        doc={doc}
        hidden={hidden}
        numbers={numbers}
        handlers={handlers}
        readOnly={readOnly}
        columns={columns}
        peers={peers}
        dragId={dragId}
        dropTarget={dropTarget}
        pages={pages}
        pageHref={pageHref}
        renderEmbed={(block) =>
          renderPageList?.(block, (patch) =>
            patchBlock(store, block.id, patch, { structural: true })
          )
        }
      />
      {readOnly ? null : <div aria-hidden onClick={focusTail} className="min-h-24 cursor-text" />}
      {menu.menu && (items.length > 0 || menu.menu.kind !== "slash") ? (
        <WikiInlineMenu
          menu={menu.menu}
          items={items}
          onHover={(index) => menu.menu && menu.update({ ...menu.menu, index })}
          onChoose={(index) => chooseMenuItem(context, index)}
        />
      ) : null}
      {readOnly ? null : <WikiSelectionToolbar root={root} />}
    </div>
  );
}

export { WikiEditor, type WikiEditorApi, type WikiEditorProps };
