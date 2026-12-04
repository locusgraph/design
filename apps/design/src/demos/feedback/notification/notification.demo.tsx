import { defineDemo, select, toggle } from "../../../registry/define-demo";
import { Bells, ListOnly, NotificationExample } from "./notification-examples";

const surfaces = ["popover", "inline"] as const;
const indicators = ["count", "dot", "none"] as const;
const tabSets = ["default", "single"] as const;

export default defineDemo({
  title: "Notification",
  isNew: true,
  previewHeight: "tall",
  description:
    "One inbox for what needs you and what happened. The bell tips on hover and rings once when something new lands. Rows hold one action inline, reveal snooze and done on hover, and close the gap when marked done. ↑ and ↓ move, Enter opens, E marks done.",
  controls: {
    surface: select(surfaces),
    indicator: select(indicators),
    tabs: select(tabSets),
    grouped: toggle(true),
    hints: toggle(true),
    empty: toggle(false),
  },
  playground: ({ surface, indicator, tabs, grouped, hints, empty }) => (
    <NotificationExample
      key={`${surface}-${tabs}-${empty}`}
      inline={surface === "inline"}
      indicator={indicator}
      tabs={tabs}
      grouped={grouped}
      hints={hints}
      empty={empty}
    />
  ),
  code: ({ surface, indicator, grouped }) => {
    const Root = surface === "inline" ? "NotificationCenter" : "NotificationPopover";
    const extra = `${surface === "popover" && indicator !== "count" ? ` indicator="${indicator}"` : ""}${grouped ? "" : " grouped={false}"}`;
    return `const notifications = useNotifications(initialItems);\n\n<${Root}\n  items={notifications.items}${extra}\n  onOpen={(item) => notifications.markRead([item.id])}\n  onDone={notifications.markDone}\n  onSnooze={notifications.snooze}\n  onRestore={notifications.restore}\n  onMarkAllRead={notifications.markRead}\n/>`;
  },
  props: [
    { name: "items", type: "Notification[]" },
    { name: "tabs", type: "NotificationTab[]", defaultValue: "Needs you, Updates, Done" },
    { name: "tab", type: "string" },
    { name: "defaultTab", type: "string", defaultValue: "the first tab" },
    { name: "grouped", type: "boolean", defaultValue: "true" },
    { name: "hints", type: "boolean", defaultValue: "true" },
    { name: "footer", type: "ReactNode" },
    { name: "now", type: "Date", defaultValue: "new Date()" },
    { name: "onOpen", type: "(item) => void" },
    { name: "onDone", type: "(item) => void" },
    { name: "onSnooze", type: "(item) => void" },
    { name: "onRestore", type: "(item) => void" },
    { name: "onMarkAllRead", type: "(ids: string[]) => void" },
    { name: "onSettings", type: "() => void" },
    { name: "NotificationPopover.indicator", type: "count | dot | none", defaultValue: "count" },
    { name: "NotificationPopover.ringKey", type: "number", defaultValue: "0" },
    { name: "NotificationBell.count", type: "number", defaultValue: "0" },
    { name: "NotificationBell.max", type: "number", defaultValue: "9" },
    {
      name: "Notification.tone",
      type: "default | interactive | good | warn | destructive | memory",
    },
  ],
  examples: {
    Bells: {
      description: "No count, a count, over nine, a dot, mid-ring and the outline button.",
      component: Bells,
      code: `<NotificationBell count={3} />
<NotificationBell count={12} />
<NotificationBell count={4} indicator="dot" />
<NotificationBell count={2} ringKey={ringKey} />`,
    },
    Inline: {
      description: "The same center without the popover, for a page or a side panel.",
      component: () => <NotificationExample inline />,
      code: `<NotificationCenter items={notifications.items} onDone={notifications.markDone} onRestore={notifications.restore} className="rounded-md border" />`,
    },
    Empty: {
      description: "Each tab has its own empty state.",
      component: () => <NotificationExample inline empty />,
      code: `<NotificationCenter items={[]} />`,
    },
    ListOnly: {
      description: "Just the list: day groups, unread dots, system items with a tone, and done.",
      component: ListOnly,
      code: `<NotificationList items={notifications.items} onOpen={(item) => notifications.markRead([item.id])} onDone={notifications.markDone} />`,
    },
  },
  composition: {
    name: "NotificationPopover",
    children: [
      { name: "NotificationBell" },
      {
        name: "NotificationCenter",
        children: [{ name: "NotificationList", children: [{ name: "NotificationItem" }] }],
      },
    ],
  },
});
