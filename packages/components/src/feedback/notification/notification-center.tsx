"use client";

import {
  Archive as ArchiveIcon,
  Check as CheckIcon,
  BellSlash as QuietIcon,
  GearSix as SettingsIcon,
} from "@phosphor-icons/react/ssr";
import * as React from "react";
import { Button } from "../../action/button";
import { ToggleGroup, ToggleGroupItem } from "../../action/toggle-group";
import { cn } from "../../cn";
import { Kbd } from "../../display/content/kbd";
import {
  itemsForTab,
  type Notification,
  type NotificationTab,
  tabCount,
} from "./model/notification-model";
import { NotificationList, type NotificationListProps } from "./notification-list";

const defaultNotificationTabs: NotificationTab[] = [
  {
    value: "needs",
    label: "Needs you",
    count: "all",
    empty: {
      title: "Nothing needs you",
      description: "Approvals, reviews and mentions land here. Enjoy the quiet.",
      icon: CheckIcon,
    },
  },
  {
    value: "updates",
    label: "Updates",
    count: "unread",
    empty: {
      title: "You're up to date",
      description: "New work from the team shows up here as it happens.",
      icon: QuietIcon,
    },
  },
  {
    value: "done",
    label: "Done",
    count: "none",
    empty: {
      title: "Nothing done yet",
      description: "Items you mark done rest here, in case you need them back.",
      icon: ArchiveIcon,
    },
  },
];

type NotificationCenterProps = Omit<React.ComponentProps<"div">, "title"> &
  Pick<NotificationListProps, "grouped" | "onOpen" | "onDone" | "onSnooze" | "onRestore"> & {
    items: Notification[];
    title?: React.ReactNode;
    tabs?: NotificationTab[];
    tab?: string;
    defaultTab?: string;
    onTabChange?: (tab: string) => void;
    now?: Date;
    onMarkAllRead?: (ids: string[]) => void;
    onSettings?: () => void;
    hints?: boolean;
    footer?: React.ReactNode;
  };

function NotificationCenter({
  items,
  title = "Inbox",
  tabs = defaultNotificationTabs,
  tab,
  defaultTab,
  onTabChange,
  now: nowProp,
  grouped,
  onOpen,
  onDone,
  onSnooze,
  onRestore,
  onMarkAllRead,
  onSettings,
  hints = true,
  footer,
  className,
  ...props
}: NotificationCenterProps) {
  const now = nowProp ?? new Date();
  const [ownTab, setOwnTab] = React.useState(defaultTab ?? tabs[0]?.value);
  const active = tab ?? ownTab;
  const activeTab = tabs.find((option) => option.value === active);
  const visible = itemsForTab(items, active, now);
  const unreadIds =
    activeTab?.value === "done" ? [] : visible.filter((item) => !item.read).map((item) => item.id);
  const changeTab = (next: string) => {
    if (!next) return;
    setOwnTab(next);
    onTabChange?.(next);
  };

  return (
    <div
      data-slot="notification-center"
      className={cn("flex min-h-0 flex-col bg-popover text-popover-foreground", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 px-4 pt-3.5 pb-2.5">
        <h2 className="text-sm font-semibold">{title}</h2>
        <div className="flex items-center gap-0.5">
          {onMarkAllRead && unreadIds.length > 0 ? (
            <Button variant="ghost" size="xs" onClick={() => onMarkAllRead(unreadIds)}>
              <CheckIcon weight="bold" aria-hidden />
              Mark all read
            </Button>
          ) : null}
          {onSettings ? (
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Notification settings"
              onClick={onSettings}
            >
              <SettingsIcon weight="bold" aria-hidden />
            </Button>
          ) : null}
        </div>
      </div>
      {tabs.length > 1 ? (
        <div className="px-4 pb-2.5">
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            value={active}
            onValueChange={changeTab}
            aria-label="Notification view"
            className="w-full"
          >
            {tabs.map((option) => {
              const count = tabCount(items, option, now);
              return (
                <ToggleGroupItem key={option.value} value={option.value} className="flex-1">
                  {option.label}
                  {count > 0 ? (
                    <span className="ml-1.5 text-[0.6875rem] text-muted-foreground tabular-nums">
                      {count}
                    </span>
                  ) : null}
                </ToggleGroupItem>
              );
            })}
          </ToggleGroup>
        </div>
      ) : null}
      <div className="max-h-[min(26rem,var(--notification-list-max,26rem))] min-h-0 overflow-y-auto overscroll-contain border-t">
        <NotificationList
          key={active}
          items={visible}
          now={now}
          done={active === "done"}
          grouped={grouped}
          label={activeTab?.label}
          empty={activeTab?.empty}
          onOpen={onOpen}
          onDone={onDone}
          onSnooze={onSnooze}
          onRestore={onRestore}
        />
      </div>
      {footer !== undefined || hints ? (
        <div className="flex items-center justify-between gap-2 border-t px-4 py-2 text-[0.6875rem] text-faint">
          {hints ? (
            <span className="flex items-center gap-1">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd> move · <Kbd>↵</Kbd> open
              {onDone && active !== "done" ? (
                <>
                  {" "}
                  · <Kbd>E</Kbd> done
                </>
              ) : null}
            </span>
          ) : null}
          {footer}
        </div>
      ) : null}
    </div>
  );
}

export { defaultNotificationTabs, NotificationCenter, type NotificationCenterProps };
