import {
  createBlock,
  markdownToBlocks,
  type WikiBlock,
  type WikiPageListItem,
  type WikiPageRef,
  type WikiPeer,
  type WikiPerson,
} from "@locusgraph/components";

const wikiPages: WikiPageRef[] = [
  { id: "onboarding", title: "Onboarding", icon: "👋" },
  { id: "billing", title: "Billing and quotas", icon: "💰" },
  { id: "keys", title: "Rotating API keys", icon: "🔒" },
  { id: "launch", title: "Launch checklist", icon: "🚀" },
];

const wikiPeople: WikiPerson[] = [
  { id: "ana", name: "Ana Ruiz", description: "Design" },
  { id: "kai", name: "Kai Nakamura", description: "Platform" },
  { id: "sam", name: "Sam Okafor", description: "Support" },
];

const lookup = { pages: wikiPages, people: wikiPeople };

function richDocument(): WikiBlock[] {
  const opening = markdownToBlocks(
    [
      "How we ship a change from idea to production. Type **/** for blocks, **@** to mention someone, **[[** to link a page.",
      "## Before you start",
      "- Read the [[Onboarding]] page",
      "- Check the open incidents",
      "  - Nothing paged in the last hour",
      "- [x] Write the change up",
      "- [ ] Get one review",
      "## Steps",
      "1. Branch from `main`",
      "2. Open a pull request",
      "3. Merge when the checks pass",
    ].join("\n"),
    lookup
  );
  const toggle = createBlock("toggle", "Why one review?", { open: true });
  const toggleChild = createBlock("p", "Two reviews slowed us down without catching more bugs.", {
    indent: 1,
  });
  const closing = markdownToBlocks(
    [
      "## Notes",
      "> Small changes, shipped often, are easier to undo.",
      "```",
      "pnpm check && pnpm build",
      "```",
      "---",
    ].join("\n"),
    lookup
  );
  return [
    ...opening,
    toggle,
    toggleChild,
    ...closing,
    createBlock("callout", "Deploys freeze on Fridays after 3 PM.", { emoji: "⚠️" }),
    createBlock("link", "", { pageId: "launch" }),
    createBlock("h2", "Related pages"),
    createBlock("pages", "", { view: "recent" }),
  ];
}

function blockGallery(): WikiBlock[] {
  return [
    createBlock("h1", "Heading 1"),
    createBlock("h2", "Heading 2"),
    createBlock("h3", "Heading 3"),
    createBlock(
      "p",
      "Plain text with <b>bold</b>, <i>italic</i>, <u>underline</u>, <s>strike</s> and <code>code</code>."
    ),
    createBlock("bullet", "Bulleted list"),
    createBlock("numbered", "Numbered list"),
    createBlock("todo", "To-do", { checked: false }),
    createBlock("todo", "Done to-do", { checked: true }),
    createBlock("toggle", "Toggle, closed", { open: false }),
    createBlock("quote", "Quote"),
    createBlock("callout", "Callout", { emoji: "💡" }),
    createBlock("code", "const answer = 42;"),
    createBlock("divider"),
    createBlock("link", "", { pageId: "keys" }),
    createBlock("video", ""),
  ];
}

function columnsDocument(): WikiBlock[] {
  return markdownToBlocks(
    [
      "## Goals",
      "- Halve the time to first deploy",
      "- One on-call rotation",
      "## Risks",
      "- Quota changes mid-month",
      "- Key rotation during a launch",
      "## Owners",
      "Ana owns design, Kai owns the platform.",
      "## Dates",
      "Beta in January, launch in March.",
    ].join("\n"),
    lookup
  );
}

const pageListItems: WikiPageListItem[] = [
  { id: "onboarding", title: "Onboarding", icon: "👋", meta: "Ana · today" },
  { id: "billing", title: "Billing and quotas", icon: "💰", meta: "Kai · yesterday" },
  { id: "keys", title: "Rotating API keys", icon: "🔒", meta: "Sam · Mon" },
  { id: "launch", title: "Launch checklist", icon: "🚀", meta: "Ana · 2 Dec" },
  { id: "incidents", title: "Incident playbook", icon: "🧯", meta: "Kai · 28 Nov" },
  { id: "pricing", title: "Pricing notes", icon: "📈", meta: "Sam · 21 Nov" },
  { id: "brand", title: "Brand voice", icon: "🎨", meta: "Ana · 14 Nov" },
];

function peersFor(blocks: WikiBlock[]): Record<string, WikiPeer[]> {
  const heading = blocks.find((block) => block.type === "h2");
  return heading
    ? { [heading.id]: [{ id: "kai", name: "Kai", color: "var(--color-memory)" }] }
    : {};
}

export {
  blockGallery,
  columnsDocument,
  pageListItems,
  peersFor,
  richDocument,
  wikiPages,
  wikiPeople,
};
