"use client";

import { BellSlash as QuietIcon } from "@phosphor-icons/react/ssr";
import * as React from "react";
import { groupByDay, type Notification, type NotificationEmpty } from "./model/notification-model";
import { NotificationItem } from "./notification-item";

type NotificationListProps = {
  items: Notification[];
  now?: Date;
  done?: boolean;
  grouped?: boolean;
  label?: string;
  empty?: NotificationEmpty;
  onOpen?: (item: Notification) => void;
  onDone?: (item: Notification) => void;
  onSnooze?: (item: Notification) => void;
  onRestore?: (item: Notification) => void;
};

const leaveMs = 220;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function NotificationEmptyState({ empty }: { empty?: NotificationEmpty }) {
  const EmptyIcon = empty?.icon ?? QuietIcon;
  return (
    <div
      data-slot="notification-empty"
      className="flex flex-col items-center gap-2 px-6 py-10 text-center"
    >
      <span className="grid size-9 animate-[locus-pop_300ms_var(--ease-out)] place-items-center rounded-pill bg-muted text-muted-foreground">
        <EmptyIcon weight="bold" aria-hidden className="size-4" />
      </span>
      <p className="text-sm font-medium">{empty?.title ?? "You're up to date"}</p>
      {empty?.description ? (
        <p className="max-w-[26ch] text-xs text-pretty text-muted-foreground">
          {empty.description}
        </p>
      ) : null}
    </div>
  );
}

function NotificationList({
  items,
  now: nowProp,
  done,
  grouped = true,
  label = "Notifications",
  empty,
  onOpen,
  onDone,
  onSnooze,
  onRestore,
}: NotificationListProps) {
  const now = nowProp ?? new Date();
  const list = React.useRef<HTMLUListElement>(null);
  const [leaving, setLeaving] = React.useState<string[]>([]);
  const groups = grouped
    ? groupByDay(items, now)
    : [{ label: "", items: [...items].sort((a, b) => b.at.getTime() - a.at.getTime()) }];
  const ordered = groups.flatMap((group) => group.items);

  const finish = (item: Notification, immediate: boolean) => {
    if (!onDone) return;
    if (immediate || prefersReducedMotion()) {
      onDone(item);
      return;
    }
    setLeaving((current) => [...current, item.id]);
    window.setTimeout(() => {
      onDone(item);
      setLeaving((current) => current.filter((id) => id !== item.id));
    }, leaveMs);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    const rows = [
      ...(list.current?.querySelectorAll<HTMLElement>("[data-notification-row]") ?? []),
    ];
    const index = rows.indexOf(document.activeElement as HTMLElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      rows[Math.max(0, Math.min(rows.length - 1, index + step))]?.focus();
      return;
    }
    const item = ordered[index];
    if (event.key.toLowerCase() === "e" && item && !done && onDone) {
      event.preventDefault();
      finish(item, true);
      requestAnimationFrame(() => rows[Math.min(index + 1, rows.length - 1)]?.focus());
    }
  };

  if (items.length === 0) return <NotificationEmptyState empty={empty} />;

  return (
    <ul
      ref={list}
      data-slot="notification-list"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="pb-1.5"
    >
      {groups.map((group) => (
        <li key={group.label || "all"} className="contents">
          {group.label ? (
            <p className="sticky top-0 z-1 bg-popover px-4 pt-2.5 pb-1 text-[0.6875rem] font-medium text-faint">
              {group.label}
            </p>
          ) : null}
          <ul className="contents">
            {group.items.map((item) => (
              <NotificationItem
                key={item.id}
                item={item}
                now={now}
                done={done}
                leaving={leaving.includes(item.id)}
                onOpen={onOpen}
                onDone={onDone ? (target) => finish(target, false) : undefined}
                onSnooze={onSnooze}
                onRestore={onRestore}
              />
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export { NotificationEmptyState, NotificationList, type NotificationListProps };
