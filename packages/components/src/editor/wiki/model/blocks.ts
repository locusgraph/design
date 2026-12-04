import type { WikiBlock, WikiBlockType, WikiGap, WikiSection } from "./types";

function newBlockId() {
  return `b${Math.random().toString(36).slice(2, 10)}`;
}

function createBlock(
  type: WikiBlockType = "p",
  html = "",
  extra: Partial<WikiBlock> = {}
): WikiBlock {
  return { id: newBlockId(), type, html, ...extra };
}

function indentOf(block: WikiBlock | undefined) {
  return block?.indent ?? 0;
}

function subtreeEnd(doc: WikiBlock[], index: number) {
  const base = indentOf(doc[index]);
  let end = index + 1;
  while (end < doc.length && indentOf(doc[end]) > base) end++;
  return end;
}

type BlockFamily = "heading" | "list" | "link" | "text" | "box";

function familyOf(type: WikiBlockType): BlockFamily {
  if (type === "h1" || type === "h2" || type === "h3") return "heading";
  if (type === "bullet" || type === "numbered" || type === "todo" || type === "toggle")
    return "list";
  if (type === "link") return "link";
  if (type === "p") return "text";
  return "box";
}

function gapOf(block: WikiBlock, previous: WikiBlock | undefined): WikiGap {
  if (!previous) return "first";
  const family = familyOf(block.type);
  const previousFamily = familyOf(previous.type);
  if (family === "heading") return "heading";
  if (previousFamily === "heading") return "after-heading";
  if (indentOf(block) > indentOf(previous) && previousFamily === "list") return "tight";
  if (indentOf(block) > 0 && indentOf(previous) > 0) {
    return family === "text" && previousFamily === "text" ? "text" : "tight";
  }
  if (family === previousFamily && (family === "list" || family === "link")) return "tight";
  if (family === "text" && previousFamily === "text") return "text";
  return "block";
}

function outlineOf(doc: WikiBlock[]) {
  const hidden = new Set<string>();
  const numbers: Record<string, number> = {};
  const counters: number[] = [];
  let hideBelow: number | null = null;
  for (const block of doc) {
    const indent = indentOf(block);
    if (hideBelow !== null && indent > hideBelow) {
      hidden.add(block.id);
      continue;
    }
    hideBelow = block.type === "toggle" && !block.open ? indent : null;
    counters.length = indent + 1;
    if (block.type === "numbered") {
      counters[indent] = (counters[indent] ?? 0) + 1;
      numbers[block.id] = counters[indent];
    } else {
      counters[indent] = 0;
    }
  }
  return { hidden, numbers };
}

function startsSection(block: WikiBlock) {
  return indentOf(block) === 0 && (block.type === "h2" || block.type === "divider");
}

function sectionsOf(doc: WikiBlock[], hidden: Set<string>): WikiSection[] {
  const sections: WikiSection[] = [];
  let current: WikiSection = { key: "intro", wide: true, items: [] };
  doc.forEach((block, index) => {
    if (startsSection(block)) {
      if (current.items.length) sections.push(current);
      current = { key: block.id, wide: block.type === "divider" || !!block.wide, items: [] };
    }
    if (!hidden.has(block.id)) current.items.push({ block, index });
  });
  if (current.items.length) sections.push(current);
  return sections;
}

const alphabet = "abcdefghijklmnopqrstuvwxyz";
const roman = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];
const bullets = ["•", "◦", "▪"];

function listMarker(number: number, indent: number) {
  if (indent % 3 === 1) return alphabet[(number - 1) % 26] ?? String(number);
  if (indent % 3 === 2) return roman[number - 1] ?? String(number);
  return String(number);
}

function bulletMarker(indent: number) {
  return bullets[indent % 3] ?? "•";
}

export {
  bulletMarker,
  createBlock,
  gapOf,
  indentOf,
  listMarker,
  newBlockId,
  outlineOf,
  sectionsOf,
  subtreeEnd,
};
