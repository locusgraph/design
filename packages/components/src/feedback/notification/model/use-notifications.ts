"use client";

import * as React from "react";
import type { Notification } from "./notification-model";

type NotificationPatch = Partial<Pick<Notification, "read" | "done" | "snoozedUntil" | "fresh">>;

function tomorrowAtNine(now = new Date()) {
  const until = new Date(now);
  until.setDate(until.getDate() + 1);
  until.setHours(9, 0, 0, 0);
  return until;
}

function useNotifications(initial: Notification[] | (() => Notification[])) {
  const [items, setItems] = React.useState(initial);

  const patch = (ids: string[], change: NotificationPatch) =>
    setItems((current) =>
      current.map((item) => (ids.includes(item.id) ? { ...item, ...change } : item))
    );

  return {
    items,
    setItems,
    add: (item: Notification) =>
      setItems((current) => [
        { ...item, fresh: true },
        ...current.filter((other) => other.id !== item.id),
      ]),
    markRead: (ids: string[]) => patch(ids, { read: true }),
    markDone: (item: Notification) => patch([item.id], { done: true, read: true }),
    restore: (item: Notification) => patch([item.id], { done: false }),
    snooze: (item: Notification, until = tomorrowAtNine()) =>
      patch([item.id], { snoozedUntil: until }),
    unsnooze: (item: Notification) => patch([item.id], { snoozedUntil: undefined }),
  };
}

type NotificationsControl = ReturnType<typeof useNotifications>;

export { type NotificationsControl, tomorrowAtNine, useNotifications };
