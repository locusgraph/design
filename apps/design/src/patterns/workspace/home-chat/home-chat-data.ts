type HomePerson = { name: string; line: string };

type HomeRow = { id: string; title: string; meta: string; urgent?: boolean };

type HomeReply = {
  text: string[];
  people?: HomePerson[];
  rows?: HomeRow[];
  actions?: string[];
  followUp?: string;
};

type HomeTurn =
  | { id: string; from: "you"; text: string }
  | { id: string; from: "agent"; reply: HomeReply };

const samplePrompts = [
  "What's on my plate today?",
  "Who knows about grant proposals?",
  "Where are the logo files?",
  "What did we decide about pricing?",
  "Someone to help with accessibility",
];

const sampleToday: HomeRow[] = [
  { id: "hero", title: "Review “Hero illustration, direction B”", meta: "review" },
  { id: "deck", title: "Council pitch deck: slide 4", meta: "due today", urgent: true },
  { id: "type", title: "Dzongkha headline lockup", meta: "due Fri" },
];

const sampleHistory = ["Who can help with the pitch deck?", "Find the voice & tone page"];

const plateReply: HomeReply = {
  text: [
    "Three things today. The pitch deck is the one with a clock on it: Karma asked for slide 4 before the dry run at 11.",
    "The hero review can wait until after lunch, and the lockup is due Friday.",
  ],
  rows: sampleToday,
  actions: ["Open My Day"],
  followUp: "Want me to block an hour this afternoon for the lockup?",
};

const peopleReply: HomeReply = {
  text: [
    "Dechen wrote the last two grant proposals, including the one that funded the field survey. Karma reviews every budget before it goes out.",
  ],
  people: [
    { name: "Dechen", line: "grant proposals, field research" },
    { name: "Karma", line: "budgets, client pitches" },
  ],
  followUp: "Should I ask Dechen for twenty minutes this week?",
};

const filesReply: HomeReply = {
  text: [
    "The logo files live on the Brand Kit page: SVG, PNG on light and dark, and the Dzongkha lockup. Kinley updated them on Monday.",
  ],
  rows: [
    { id: "brand-kit", title: "Brand Kit", meta: "page" },
    { id: "logo-use", title: "Using the logo", meta: "playbook" },
  ],
  actions: ["Open Brand Kit"],
};

const pricingReply: HomeReply = {
  text: [
    "On 18 November the team settled on retainers from three months, with one fixed price per phase instead of hourly rates. Karma wrote it up on the Pricing page.",
  ],
  rows: [{ id: "pricing", title: "Pricing: retainers and phases", meta: "decision" }],
  followUp: "Want the one-line version to paste into a proposal?",
};

const fallbackReply: HomeReply = {
  text: [
    "I couldn't find that in the team's memory yet. Try naming a project, a person or a page, and I'll look again.",
  ],
  followUp: "Or ask someone on the team: Karma usually knows where things are.",
};

function replyTo(question: string): HomeReply {
  const asked = question.toLowerCase();
  if (/plate|today|due/.test(asked)) return plateReply;
  if (/who|someone|help|knows/.test(asked)) return peopleReply;
  if (/logo|file|where/.test(asked)) return filesReply;
  if (/pric|decide|retainer/.test(asked)) return pricingReply;
  return fallbackReply;
}

function greetingFor(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export {
  greetingFor,
  type HomePerson,
  type HomeReply,
  type HomeRow,
  type HomeTurn,
  replyTo,
  sampleHistory,
  samplePrompts,
  sampleToday,
};
