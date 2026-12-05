import type { MarkMotionState } from "@locusgraph/brand";
import type { AgentStep } from "@locusgraph/loop";

type SessionTone = "warn" | "working" | "good" | "idle";

type StageSession = {
  id: string;
  title: string;
  status: string;
  tone: SessionTone;
  age: string;
  mark: MarkMotionState;
  ask: string;
  reply?: string;
  steps?: AgentStep[];
};

const stageSessions: StageSession[] = [
  {
    id: "invoice",
    title: "Send the March invoice",
    status: "Waiting on you",
    tone: "warn",
    age: "2m",
    mark: "processing",
    ask: "Send Northwind their March invoice.",
  },
  {
    id: "reconcile",
    title: "Reconcile Stripe payouts",
    status: "Working",
    tone: "working",
    age: "4m",
    mark: "thinking",
    ask: "Match last week's Stripe payouts to the ledger.",
    steps: [
      { id: "fetch", title: "Fetch 14 payouts", status: "done" },
      { id: "match", title: "Match payouts to invoices", status: "running", detail: "9 of 14" },
      { id: "flag", title: "Flag anything that does not add up", status: "pending" },
    ],
  },
  {
    id: "refund",
    title: "Refund order #4471",
    status: "Done",
    tone: "good",
    age: "18m",
    mark: "success",
    ask: "Refund order #4471, the customer was charged twice.",
    reply: "Refunded **$86.00** to the card ending 4242. Maya approved it at 4:12 PM.",
    steps: [
      { id: "find", title: "Find the duplicate charge", status: "done" },
      { id: "refund", title: "Refund $86.00", status: "done" },
    ],
  },
  {
    id: "renewals",
    title: "Draft renewal emails",
    status: "Queued",
    tone: "idle",
    age: "1h",
    mark: "idle",
    ask: "Draft renewal emails for accounts that renew in April.",
    reply: "Queued. I will start once the payout reconciliation finishes.",
  },
  {
    id: "dunning",
    title: "Pause dunning for Acme",
    status: "Done",
    tone: "good",
    age: "3h",
    mark: "success",
    ask: "Pause dunning for Acme until their PO clears.",
    reply: "Dunning is paused for **Acme** until April 30. Nothing else changed.",
  },
];

export { type SessionTone, type StageSession, stageSessions };
