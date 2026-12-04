"use client";

import {
  ArrowCounterClockwise as RestoreIcon,
  Clock as SnoozeIcon,
} from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { Button } from "../../action/button";
import { useIsClient } from "../../client/use-is-client";
import { cn } from "../../cn";
import { describeNotification, type Notification, relativeTime } from "./model/notification-model";
import { ArchiveButton } from "./parts/archive-button";
import { NotificationGlyph } from "./parts/notification-glyph";

type NotificationItemProps = {
  item: Notification;
  now: Date;
  done?: boolean;
  leaving?: boolean;
  onOpen?: (item: Notification) => void;
  onDone?: (item: Notification) => void;
  onSnooze?: (item: Notification) => void;
  onRestore?: (item: Notification) => void;
};

const rowAction = "text-muted-foreground hover:text-foreground";

function NotificationItem({
  item,
  now,
  done,
  leaving,
  onOpen,
  onDone,
  onSnooze,
  onRestore,
}: NotificationItemProps) {
  const onClient = useIsClient();
  const unread = !done && !item.read;
  const open = (event: React.SyntheticEvent) => {
    if ((event.target as HTMLElement).closest("button")) return;
    onOpen?.(item);
  };
  const snoozable = item.snoozable ?? !!onSnooze;

  return (
    <li
      data-slot="notification-item"
      data-leaving={leaving ? "" : undefined}
      data-fresh={item.fresh ? "" : undefined}
      className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-220 ease-(--ease-locus-out) data-fresh:animate-[locus-enter-rise_300ms_var(--ease-locus-out)] data-leaving:grid-rows-[0fr] data-leaving:opacity-0 motion-reduce:transition-none"
    >
      <div className="min-h-0 overflow-hidden">
        <div
          data-notification-row=""
          data-unread={unread ? "" : undefined}
          role="link"
          tabIndex={0}
          aria-label={`${describeNotification(item)}${unread ? ", new" : ""}`}
          onClick={open}
          onKeyDown={(event) => {
            if (event.key === "Enter" && event.target === event.currentTarget) onOpen?.(item);
          }}
          className={cn(
            "group/notification relative mx-1.5 flex cursor-pointer items-start gap-3 rounded-md py-2.5 pr-2.5 pl-4 transition-[background-color,translate] duration-150 ease-locus-out locus-focus-ring-inset active:not-has-[button:active]:bg-muted in-data-leaving:translate-x-2.5 motion-reduce:transition-none",
            `[@media(hover:hover)_and_(pointer:fine)]:hover:bg-muted/70`,
            !unread && "text-muted-foreground"
          )}
        >
          <span
            aria-hidden
            className="absolute top-[1.125rem] left-1.5 size-1.5 scale-60 rounded-pill bg-interactive opacity-0 transition-[opacity,scale] duration-200 ease-(--ease-locus-out) group-data-unread/notification:scale-100 group-data-unread/notification:opacity-100"
          />
          <NotificationGlyph item={item} />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            {item.actor ? (
              <>
                <p className="text-code leading-snug text-pretty">
                  <span className="font-medium text-foreground">{item.actor.name}</span>
                  {item.verb ? <span className="text-muted-foreground"> {item.verb}</span> : null}
                </p>
                <p className="line-clamp-2 text-xs leading-snug text-foreground/80">{item.title}</p>
              </>
            ) : (
              <>
                <p className="text-code leading-snug font-medium text-pretty group-data-unread/notification:text-foreground">
                  {item.title}
                </p>
                {item.verb ? (
                  <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                    {item.verb}
                  </p>
                ) : null}
              </>
            )}
            {item.action && !done ? (
              <div className="mt-1.5 flex items-center gap-1.5">
                <Button size="xs" variant="outline" onClick={item.action.onClick}>
                  {item.action.label}
                </Button>
              </div>
            ) : null}
          </div>
          <time
            dateTime={item.at.toISOString()}
            className={cn(
              "shrink-0 pt-0.5 text-2xs text-faint tabular-nums transition-opacity duration-150 ease-locus-out pointer-coarse:hidden group-focus-within/notification:opacity-0 group-has-data-archiving/notification:opacity-0",
              `[@media(hover:hover)_and_(pointer:fine)]:group-hover/notification:opacity-0`
            )}
          >
            {onClient ? relativeTime(item.at, now) : null}
          </time>
          <div
            className={cn(
              "absolute top-1.5 right-2 flex -translate-y-0.5 scale-[0.97] gap-0.5 rounded-md border bg-popover p-0.5 opacity-0 transition-[opacity,translate,scale] duration-150 ease-(--ease-locus-out) pointer-events-none group-focus-within/notification:pointer-events-auto group-focus-within/notification:translate-y-0 group-focus-within/notification:scale-100 group-focus-within/notification:opacity-100 pointer-coarse:pointer-events-auto pointer-coarse:static pointer-coarse:translate-y-0 pointer-coarse:scale-100 pointer-coarse:border-0 pointer-coarse:bg-transparent pointer-coarse:opacity-100 has-data-archiving:pointer-events-auto has-data-archiving:translate-y-0 has-data-archiving:scale-100 has-data-archiving:opacity-100 motion-reduce:transition-none",
              `[@media(hover:hover)_and_(pointer:fine)]:group-hover/notification:pointer-events-auto [@media(hover:hover)_and_(pointer:fine)]:group-hover/notification:translate-y-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover/notification:scale-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover/notification:opacity-100`
            )}
          >
            {done ? (
              onRestore ? (
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Move back to inbox"
                  className={rowAction}
                  onClick={() => onRestore(item)}
                >
                  <RestoreIcon weight="bold" aria-hidden />
                </Button>
              ) : null
            ) : (
              <>
                {snoozable && onSnooze ? (
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-label="Snooze until tomorrow"
                    className={rowAction}
                    onClick={() => onSnooze(item)}
                  >
                    <SnoozeIcon weight="bold" aria-hidden />
                  </Button>
                ) : null}
                {onDone ? <ArchiveButton onArchive={() => onDone(item)} /> : null}
              </>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export { NotificationItem, type NotificationItemProps };
