"use client";

import * as React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../../overlay/popover";
import { describeNotification, unreadCount } from "./model/notification-model";
import { NotificationBell, type NotificationBellProps } from "./notification-bell";
import { NotificationCenter, type NotificationCenterProps } from "./notification-center";

type NotificationPopoverProps = NotificationCenterProps & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  count?: number;
  indicator?: NotificationBellProps["indicator"];
  ringKey?: number;
  bellLabel?: string;
  align?: "start" | "center" | "end";
};

function focusFirstRow(event: Event) {
  const content = event.currentTarget;
  if (!(content instanceof HTMLElement)) return;
  const row = content.querySelector<HTMLElement>("[data-notification-row]");
  if (!row) return;
  event.preventDefault();
  row.focus();
}

function NotificationPopover({
  open,
  defaultOpen,
  onOpenChange,
  count,
  indicator,
  ringKey = 0,
  bellLabel,
  align = "end",
  className,
  ...center
}: NotificationPopoverProps) {
  const now = center.now ?? new Date();
  const unread = count ?? unreadCount(center.items, now, center.tabs?.[0]?.value ?? "needs");
  const freshest = center.items.find((item) => item.fresh);
  const [announced, setAnnounced] = React.useState("");

  React.useEffect(() => {
    if (ringKey > 0 && freshest)
      setAnnounced(`New notification: ${describeNotification(freshest)}`);
  }, [ringKey, freshest]);

  return (
    <Popover open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <NotificationBell
          count={unread}
          indicator={indicator}
          ringKey={ringKey}
          label={bellLabel}
        />
      </PopoverTrigger>
      <span className="sr-only" role="status" aria-live="polite">
        {announced}
      </span>
      <PopoverContent
        align={align}
        sideOffset={8}
        onOpenAutoFocus={focusFirstRow}
        className="w-[min(24rem,calc(100vw-1.5rem))] overflow-hidden p-0 [--notification-list-max:max(10rem,calc(var(--radix-popover-content-available-height)-9.5rem))]"
      >
        <NotificationCenter {...center} now={now} className={className} />
      </PopoverContent>
    </Popover>
  );
}

export { NotificationPopover, type NotificationPopoverProps };
