import type { Icon } from "@phosphor-icons/react";

type NotificationActor = { name: string; avatar?: string; initials?: string };

type NotificationTone = "default" | "interactive" | "good" | "warn" | "destructive" | "memory";

type NotificationAction = { label: string; onClick: () => void };

type Notification = {
  id: string;
  category: string;
  title: string;
  at: Date;
  actor?: NotificationActor;
  verb?: string;
  icon?: Icon;
  tone?: NotificationTone;
  read?: boolean;
  done?: boolean;
  snoozedUntil?: Date;
  fresh?: boolean;
  snoozable?: boolean;
  action?: NotificationAction;
};

type NotificationEmpty = { title: string; description?: string; icon?: Icon };

type NotificationTab = {
  value: string;
  label: string;
  count?: "all" | "unread" | "none";
  empty?: NotificationEmpty;
};

const doneTab = "done";

const minute = 60_000;

function relativeTime(at: Date, now: Date, locale?: string) {
  const minutes = Math.max(0, Math.round((now.getTime() - at.getTime()) / minute));
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m`;
  if (minutes < 60 * 24) return `${Math.round(minutes / 60)}h`;
  if (minutes < 60 * 24 * 6) return at.toLocaleDateString(locale, { weekday: "short" });
  return at.toLocaleDateString(locale, { day: "numeric", month: "short" });
}

function sameDay(a: Date, b: Date) {
  return a.toDateString() === b.toDateString();
}

function isLive(item: Notification, now: Date) {
  return !item.done && !(item.snoozedUntil && item.snoozedUntil > now);
}

function itemsForTab(items: Notification[], tab: string | undefined, now: Date) {
  if (tab === doneTab) return items.filter((item) => item.done);
  const live = items.filter((item) => isLive(item, now));
  return tab ? live.filter((item) => item.category === tab) : live;
}

function tabCount(items: Notification[], tab: NotificationTab, now: Date) {
  if (tab.count === "none" || tab.value === doneTab) return 0;
  const inTab = itemsForTab(items, tab.value, now);
  return tab.count === "unread" ? inTab.filter((item) => !item.read).length : inTab.length;
}

function groupByDay(
  items: Notification[],
  now: Date,
  labels = { today: "Today", earlier: "Earlier" }
) {
  const sorted = [...items].sort((a, b) => b.at.getTime() - a.at.getTime());
  return [
    { label: labels.today, items: sorted.filter((item) => sameDay(item.at, now)) },
    { label: labels.earlier, items: sorted.filter((item) => !sameDay(item.at, now)) },
  ].filter((group) => group.items.length > 0);
}

function unreadCount(items: Notification[], now: Date, category?: string) {
  return itemsForTab(items, category, now).filter((item) => !item.read).length;
}

function describeNotification(item: Notification) {
  return [item.actor?.name, item.verb, item.title].filter(Boolean).join(" ");
}

export {
  describeNotification,
  doneTab,
  groupByDay,
  itemsForTab,
  type Notification,
  type NotificationAction,
  type NotificationActor,
  type NotificationEmpty,
  type NotificationTab,
  type NotificationTone,
  relativeTime,
  tabCount,
  unreadCount,
};
