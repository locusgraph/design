import type { RiskLevel } from "@locusgraph/loop";

type AskApproval = {
  tool: string;
  actionLabel: string;
  risk: RiskLevel;
  input: Record<string, string>;
  done: string;
};

type AskAnswer = { thinking: string; reply: string; approval?: AskApproval };

type AskRule = { pattern: RegExp; answer: AskAnswer };

const askRules: AskRule[] = [
  {
    pattern: /refund|charge/i,
    answer: {
      thinking: "Finding the duplicate charge…",
      reply:
        "Found it. Order **#4471** was charged twice. I can refund **$86.00** to the card ending 4242. It moves money, so I need your OK first.",
      approval: {
        tool: "refund_payment",
        actionLabel: "Refund $86.00",
        risk: "write",
        input: { order: "#4471", amount: "$86.00", card: "•••• 4242" },
        done: "Refunded. **$86.00** is on its way back to the card ending 4242, usually 5 to 10 days.",
      },
    },
  },
  {
    pattern: /remind|email|send|invoice/i,
    answer: {
      thinking: "Drafting the reminder…",
      reply:
        "Drafted a friendly reminder for **INV-2038**, $640.00, 12 days overdue. It goes to ap@northwind.io once you approve.",
      approval: {
        tool: "send_email",
        actionLabel: "Send reminder",
        risk: "write",
        input: { to: "ap@northwind.io", invoice: "INV-2038", amount: "$640.00" },
        done: "Sent. I will tell you when Northwind opens it or pays.",
      },
    },
  },
  {
    pattern: /delete|cancel|remove|archive/i,
    answer: {
      thinking: "Checking what that would touch…",
      reply:
        "That cancels the **Acme** subscription and stops 3 scheduled invoices. It cannot be undone, so it waits for you.",
      approval: {
        tool: "cancel_subscription",
        actionLabel: "Cancel subscription",
        risk: "destructive",
        input: { customer: "Acme", subscription: "sub_8Kd2", invoices: "3 scheduled" },
        done: "Cancelled. Acme keeps access until April 30 and no new invoices go out.",
      },
    },
  },
  {
    pattern: /spend|fee|cost|usage|how much|total/i,
    answer: {
      thinking: "Reading the ledger…",
      reply:
        "Stripe fees came to **$412.18** in March, 2.9% of volume. That is $38 more than February, mostly from two large card payments.",
    },
  },
];

const fallback: AskAnswer = {
  thinking: "Working out the steps…",
  reply:
    "I can do that. I will read what I need first, and anything that writes, sends or spends waits for your approval.",
};

function answerFor(text: string): AskAnswer {
  return askRules.find((rule) => rule.pattern.test(text))?.answer ?? fallback;
}

const askSuggestions = [
  { label: "Refund #4471", text: "Refund the duplicate charge on #4471" },
  { label: "Stripe fees", text: "What did we spend on Stripe fees?" },
  { label: "Remind Northwind", text: "Remind Northwind about INV-2038" },
  { label: "Cancel Acme", text: "Cancel the Acme subscription" },
];

const askGhostLines = askSuggestions.map((suggestion) => suggestion.text);

export { type AskAnswer, type AskApproval, answerFor, askGhostLines, askSuggestions };
