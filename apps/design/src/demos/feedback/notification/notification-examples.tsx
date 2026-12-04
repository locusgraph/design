import {
  Button,
  NotificationBell,
  NotificationCenter,
  NotificationList,
  NotificationPopover,
  type NotificationTab,
  useNotifications,
} from "@locusgraph/components";
import * as React from "react";
import { arrival, demoNow, sampleNotifications } from "./notification-data";

type NotificationExampleProps = {
  inline?: boolean;
  indicator?: "count" | "dot" | "none";
  tabs?: "default" | "single";
  grouped?: boolean;
  hints?: boolean;
  empty?: boolean;
};

const singleTab: NotificationTab[] = [{ value: "needs", label: "All", count: "all" }];

function NotificationExample({
  inline,
  indicator = "count",
  tabs = "default",
  grouped = true,
  hints = true,
  empty,
}: NotificationExampleProps) {
  const notifications = useNotifications(() => (empty ? [] : sampleNotifications()));
  const [ringKey, setRingKey] = React.useState(0);
  const shared = {
    items: notifications.items,
    now: demoNow,
    tabs: tabs === "single" ? singleTab : undefined,
    grouped,
    hints,
    onOpen: (item: { id: string }) => notifications.markRead([item.id]),
    onDone: notifications.markDone,
    onSnooze: notifications.snooze,
    onRestore: notifications.restore,
    onMarkAllRead: notifications.markRead,
    onSettings: () => {},
    footer: (
      <a href="#feed" className="rounded-sm locus-focus-ring hover:text-foreground">
        Open the feed
      </a>
    ),
  };

  if (inline) {
    return <NotificationCenter {...shared} className="w-full max-w-sm rounded-md border" />;
  }

  return (
    <div className="flex min-h-[36rem] w-full items-start justify-center gap-3 pt-2">
      <NotificationPopover {...shared} indicator={indicator} ringKey={ringKey} />
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          notifications.add(arrival());
          setRingKey((key) => key + 1);
        }}
      >
        Simulate a new item
      </Button>
    </div>
  );
}

function Bells() {
  return (
    <div className="flex items-center gap-4">
      <NotificationBell count={0} />
      <NotificationBell count={3} />
      <NotificationBell count={12} />
      <NotificationBell count={4} indicator="dot" />
      <NotificationBell count={2} ringKey={1} />
      <NotificationBell count={5} variant="outline" size="icon" />
    </div>
  );
}

function ListOnly() {
  const notifications = useNotifications(sampleNotifications);
  return (
    <div className="w-full max-w-sm rounded-md border bg-popover">
      <NotificationList
        items={notifications.items.filter((item) => !item.done)}
        now={demoNow}
        onOpen={(item) => notifications.markRead([item.id])}
        onDone={notifications.markDone}
      />
    </div>
  );
}

export { Bells, ListOnly, NotificationExample };
