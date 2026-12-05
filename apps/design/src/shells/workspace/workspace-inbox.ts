import type { Notification } from "@locusgraph/components";

const workspaceNow = new Date(2026, 11, 3, 13, 10);

function at(daysAgo: number, hour: number, minute = 0) {
  return new Date(2026, 11, 3 - daysAgo, hour, minute);
}

const noop = () => {};

function workspaceInbox(): Notification[] {
  return [
    {
      id: "slide-4",
      category: "needs",
      actor: { name: "Karma" },
      verb: "asked for your eyes",
      title: "Council pitch: can you check slide 4?",
      at: at(0, 12, 50),
      action: { label: "Open", onClick: noop },
    },
    {
      id: "hero",
      category: "needs",
      actor: { name: "Karma" },
      verb: "mentioned you",
      title: "“Direction B is lovely. Can we see it with the Dzongkha headline?”",
      at: at(0, 8, 40),
      action: { label: "Reply", onClick: noop },
    },
    {
      id: "review",
      category: "needs",
      actor: { name: "Tashi" },
      verb: "asked you to wrap up a review",
      title: "Navigation: sticky header on mobile",
      at: at(1, 16, 5),
      action: { label: "Mark done", onClick: noop },
    },
    {
      id: "shipped",
      category: "updates",
      actor: { name: "Kinley" },
      title: "Shipped the Brand Kit page with the new logo files",
      at: at(0, 10, 15),
    },
    {
      id: "survey",
      category: "updates",
      actor: { name: "Ugyen" },
      title: "Posted 12 interview notes from the field survey",
      at: at(2, 15, 30),
      read: true,
    },
  ];
}

export { workspaceInbox, workspaceNow };
