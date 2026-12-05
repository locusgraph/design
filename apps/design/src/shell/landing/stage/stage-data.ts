import type { AgentMessage, AgentStep, DecisionLogEntry, ToolPart } from "@locusgraph/loop";

const askMessage: AgentMessage = {
  id: "stage-ask",
  role: "user",
  parts: [{ type: "text", text: "Send Northwind their March invoice." }],
};

const replyMessage: AgentMessage = {
  id: "stage-reply",
  role: "assistant",
  parts: [
    {
      type: "text",
      text: "I drafted **INV-2041** for $1,240.00 from the March usage. It goes to ap@northwind.io once you approve.",
    },
  ],
};

const stageSteps: AgentStep[] = [
  { id: "usage", title: "Read March usage", status: "done" },
  { id: "draft", title: "Draft INV-2041", status: "done" },
  { id: "send", title: "Send to ap@northwind.io", status: "running" },
];

const invoicePart: ToolPart = {
  type: "tool-send_invoice",
  toolCallId: "call_stage",
  state: "approval-requested",
  input: { to: "ap@northwind.io", invoice: "INV-2041", amount: "$1,240.00" },
};

const minutesAgo = (minutes: number) => Date.now() - minutes * 60_000;

const earlierDecisions: DecisionLogEntry[] = [
  {
    id: "stage-draft",
    title: "Draft INV-2041",
    decision: { approved: true, by: "Maya Chen", at: minutesAgo(6) },
  },
  {
    id: "stage-delete",
    title: "Delete 3 old drafts",
    decision: {
      approved: false,
      by: "Maya Chen",
      at: minutesAgo(4),
      reason: "Archive them instead.",
    },
  },
];

export { askMessage, earlierDecisions, invoicePart, replyMessage, stageSteps };
