import type { Notification } from "@locusgraph/components";
import {
  CreditCard as BillingIcon,
  Key as KeyIcon,
  Warning as WarnIcon,
} from "@phosphor-icons/react/ssr";

const demoNow = new Date(2026, 11, 4, 11, 30);

function at(daysAgo: number, hour: number, minute = 0) {
  return new Date(2026, 11, 4 - daysAgo, hour, minute);
}

const noop = () => {};

function sampleNotifications(): Notification[] {
  return [
    {
      id: "review",
      category: "needs",
      actor: { name: "Ana Ruiz" },
      verb: "asked you to review",
      title: "Usage chart: switch the y-axis to cents",
      at: at(0, 11, 12),
      action: { label: "Review", onClick: noop },
    },
    {
      id: "mention",
      category: "needs",
      actor: { name: "Kai Nakamura" },
      verb: "mentioned you",
      title: "“Can you check the quota copy before we ship the alert?”",
      at: at(0, 9, 40),
      action: { label: "Reply", onClick: noop },
    },
    {
      id: "approve",
      category: "needs",
      actor: { name: "Sam Okafor" },
      verb: "requested a top-up of $500",
      title: "Team workspace, December",
      at: at(1, 16, 5),
      read: true,
      action: { label: "Approve", onClick: noop },
    },
    {
      id: "quota",
      category: "updates",
      icon: WarnIcon,
      tone: "warn",
      title: "Quota at 80%",
      verb: "Production key used 8,000 of 10,000 requests",
      at: at(0, 8, 15),
    },
    {
      id: "key",
      category: "updates",
      icon: KeyIcon,
      tone: "good",
      title: "Key rotated",
      verb: "Staging key rotated with no downtime",
      at: at(2, 14, 0),
      read: true,
    },
    {
      id: "invoice",
      category: "updates",
      icon: BillingIcon,
      tone: "interactive",
      title: "Invoice ready",
      verb: "November invoice: $1,240.00",
      at: at(6, 10, 0),
    },
    {
      id: "shipped",
      category: "needs",
      actor: { name: "Ana Ruiz" },
      verb: "closed",
      title: "Checkbox hover states",
      at: at(3, 12, 0),
      done: true,
      read: true,
    },
  ];
}

function arrival(): Notification {
  return {
    id: `live-${Date.now()}`,
    category: "needs",
    actor: { name: "Kai Nakamura" },
    verb: "asked for your eyes",
    title: "Billing page: one round of notes before Friday",
    at: new Date(demoNow.getTime() + 60_000),
    action: { label: "Open", onClick: noop },
  };
}

export { arrival, demoNow, sampleNotifications };
