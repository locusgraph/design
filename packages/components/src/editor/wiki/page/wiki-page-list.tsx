"use client";

import * as React from "react";
import { cn } from "../../../cn";

type WikiPageListView = { value: string; label: string; empty?: string };

type WikiPageListItem = {
  id: string;
  title: string;
  icon?: string;
  href?: string;
  meta?: React.ReactNode;
  badge?: React.ReactNode;
};

type WikiPageListProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  views?: WikiPageListView[];
  view?: string;
  onViewChange?: (view: string) => void;
  items: WikiPageListItem[];
  limit?: number;
  readOnly?: boolean;
  onItemClick?: (item: WikiPageListItem) => void;
};

const viewButton = cn(
  "rounded-sm px-2 py-1 text-[0.86em] text-muted-foreground transition-[color,background-color,scale] duration-150 ease-locus-out active:not-disabled:scale-[0.97] motion-reduce:active:scale-100 aria-pressed:bg-foreground/10 aria-pressed:text-foreground disabled:opacity-50 locus-focus-ring",
  `[@media(hover:hover)_and_(pointer:fine)]:enabled:hover:text-foreground`
);

const row = cn(
  "-mx-2 flex min-h-9 items-center gap-2.5 rounded-sm px-2 py-1 text-left transition-colors duration-150 ease-locus-out locus-focus-ring-inset",
  `[@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent`
);

function WikiPageList({
  views = [],
  view,
  onViewChange,
  items,
  limit = 6,
  readOnly,
  onItemClick,
  className,
  ...props
}: WikiPageListProps) {
  const [showAll, setShowAll] = React.useState(false);
  const active = view ?? views[0]?.value;
  const shown = showAll ? items : items.slice(0, limit);
  const empty = views.find((option) => option.value === active)?.empty ?? "No pages yet.";

  return (
    <div data-slot="wiki-page-list" className={cn("flex flex-col", className)} {...props}>
      {views.length > 0 ? (
        <div
          role="group"
          aria-label="List view"
          className="mb-1.5 flex items-center gap-0.5 border-b pb-1.5"
        >
          {views.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={option.value === active}
              disabled={readOnly && option.value !== active}
              onClick={() => option.value !== active && onViewChange?.(option.value)}
              className={viewButton}
            >
              {option.label}
            </button>
          ))}
          <span className="ml-auto font-mono text-xs text-faint tabular-nums">{items.length}</span>
        </div>
      ) : null}
      {items.length === 0 ? (
        <p className="py-2 text-[0.9em] text-faint">{empty}</p>
      ) : (
        <ul className="flex flex-col">
          {shown.map((item) => {
            const content = (
              <>
                <span aria-hidden className="w-5 shrink-0 text-center">
                  {item.icon ?? "📄"}
                </span>
                <span className="min-w-0 truncate font-medium">{item.title || "Untitled"}</span>
                {item.badge}
                <span className="ml-auto shrink-0 text-[0.82em] text-faint">{item.meta}</span>
              </>
            );
            return (
              <li key={item.id}>
                {item.href ? (
                  <a href={item.href} className={row} onClick={() => onItemClick?.(item)}>
                    {content}
                  </a>
                ) : (
                  <button
                    type="button"
                    className={cn(row, "w-[calc(100%+1rem)]")}
                    onClick={() => onItemClick?.(item)}
                  >
                    {content}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {items.length > limit ? (
        <button
          type="button"
          onClick={() => setShowAll((current) => !current)}
          className={cn(viewButton, "mt-1 self-start")}
        >
          {showAll ? "Show fewer" : `Show all ${items.length}`}
        </button>
      ) : null}
    </div>
  );
}

export { WikiPageList, type WikiPageListItem, type WikiPageListProps, type WikiPageListView };
