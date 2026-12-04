import type { WikiBlockType } from "./types";

type WikiBlockKind = {
  type: WikiBlockType;
  label: string;
  hint: string;
  keywords: string;
  shortcut?: string;
  glyph: string;
};

const wikiBlockKinds: WikiBlockKind[] = [
  {
    type: "p",
    label: "Text",
    hint: "Just start writing with plain text.",
    keywords: "text paragraph plain",
    glyph: "Aa",
  },
  {
    type: "h1",
    label: "Heading 1",
    hint: "Big section heading.",
    keywords: "h1 heading title large",
    shortcut: "#",
    glyph: "H1",
  },
  {
    type: "h2",
    label: "Heading 2",
    hint: "Medium section heading.",
    keywords: "h2 heading subtitle",
    shortcut: "##",
    glyph: "H2",
  },
  {
    type: "h3",
    label: "Heading 3",
    hint: "Small section heading.",
    keywords: "h3 heading small",
    shortcut: "###",
    glyph: "H3",
  },
  {
    type: "bullet",
    label: "Bulleted list",
    hint: "Create a simple bulleted list.",
    keywords: "bullet list ul unordered",
    shortcut: "-",
    glyph: "•",
  },
  {
    type: "numbered",
    label: "Numbered list",
    hint: "Create a list with numbering.",
    keywords: "numbered list ol ordered",
    shortcut: "1.",
    glyph: "1.",
  },
  {
    type: "todo",
    label: "To-do list",
    hint: "Track tasks with a to-do list.",
    keywords: "todo task check checkbox",
    shortcut: "[]",
    glyph: "☐",
  },
  {
    type: "toggle",
    label: "Toggle list",
    hint: "Toggles can hide and show content inside.",
    keywords: "toggle collapse details",
    shortcut: ">",
    glyph: "▸",
  },
  {
    type: "quote",
    label: "Quote",
    hint: "Capture a quote.",
    keywords: "quote blockquote",
    shortcut: '"',
    glyph: "❝",
  },
  {
    type: "callout",
    label: "Callout",
    hint: "Make writing stand out.",
    keywords: "callout note info tip",
    glyph: "💡",
  },
  {
    type: "code",
    label: "Code",
    hint: "Capture a code snippet.",
    keywords: "code snippet pre",
    shortcut: "```",
    glyph: "</>",
  },
  {
    type: "divider",
    label: "Divider",
    hint: "Visually divide blocks.",
    keywords: "divider hr line rule",
    shortcut: "---",
    glyph: "—",
  },
  {
    type: "link",
    label: "Link to page",
    hint: "Show another page as a link with its icon.",
    keywords: "link page subpage reference",
    glyph: "↗",
  },
  {
    type: "video",
    label: "Video",
    hint: "Paste a YouTube link and play it on the page.",
    keywords: "video youtube embed watch media",
    glyph: "▶",
  },
  {
    type: "pages",
    label: "Page list",
    hint: "A live list of pages.",
    keywords: "pages list database recent linked",
    glyph: "☰",
  },
];

const wikiPlaceholders: Record<WikiBlockType, string> = {
  p: "Type '/' for commands",
  h1: "Heading 1",
  h2: "Heading 2",
  h3: "Heading 3",
  bullet: "List",
  numbered: "List",
  todo: "To-do",
  toggle: "Toggle",
  quote: "Empty quote",
  callout: "Type something…",
  code: "Code",
  divider: "",
  link: "",
  video: "",
  pages: "",
};

const calloutEmoji = ["💡", "⚠️", "✅", "📌", "🔥", "ℹ️", "🧵"];

const listTypes: WikiBlockType[] = ["bullet", "numbered", "todo", "toggle"];
const containerTypes: WikiBlockType[] = [...listTypes, "quote", "callout"];
const atomicTypes: WikiBlockType[] = ["divider", "link", "video", "pages"];

function kindOf(type: WikiBlockType) {
  return wikiBlockKinds.find((kind) => kind.type === type);
}

export {
  atomicTypes,
  calloutEmoji,
  containerTypes,
  kindOf,
  listTypes,
  type WikiBlockKind,
  wikiBlockKinds,
  wikiPlaceholders,
};
