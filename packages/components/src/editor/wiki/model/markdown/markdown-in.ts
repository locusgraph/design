import { createBlock } from "../blocks";
import { escapeHtml, mentionHtml } from "../html";
import type { WikiBlock, WikiBlockType, WikiPageRef, WikiPerson } from "../types";
import { parseYouTube } from "../youtube";

type MarkdownLookup = { pages?: WikiPageRef[]; people?: WikiPerson[] };

function linkPageMentions(html: string, pages: WikiPageRef[]) {
  return html.replace(/\[\[([^\]]+)\]\]/g, (match, title: string) => {
    const page = pages.find((candidate) => candidate.title.toLowerCase() === title.toLowerCase());
    return page ? mentionHtml("page", page.id, page.title) : match;
  });
}

function linkPersonMentions(html: string, people: WikiPerson[]) {
  return html.replace(/@([a-z][\w-]*)\b/g, (match, id: string) => {
    const person = people.find((candidate) => candidate.id === id);
    return person ? mentionHtml("person", person.id, person.name) : match;
  });
}

function inlineMarkdownToHtml(text: string, { pages = [], people = [] }: MarkdownLookup = {}) {
  let html = escapeHtml(text);
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  html = html.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  html = html.replace(/(^|[^*])\*([^*]+)\*/g, "$1<i>$2</i>");
  html = html.replace(/~~([^~]+)~~/g, "<s>$1</s>");
  html = html.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>');
  return linkPersonMentions(linkPageMentions(html, pages), people);
}

function readCodeFence(lines: string[], start: number) {
  const body: string[] = [];
  let index = start + 1;
  while (index < lines.length && !lines[index]?.trim().startsWith("```")) {
    body.push(lines[index] ?? "");
    index++;
  }
  return { block: createBlock("code", escapeHtml(body.join("\n"))), end: index };
}

function lineToBlock(raw: string, lookup: MarkdownLookup): WikiBlock {
  const indent = Math.min(3, Math.floor((raw.match(/^\s*/)?.[0].length ?? 0) / 2));
  const line = raw.trim();
  const html = (text: string) => inlineMarkdownToHtml(text, lookup);
  const heading = line.match(/^(#{1,3})\s+(.*)$/);
  if (heading)
    return createBlock(`h${heading[1]?.length}` as WikiBlockType, html(heading[2] ?? ""));
  const todo = line.match(/^[-*]\s+\[([ xX])\]\s+(.*)$/);
  if (todo) return createBlock("todo", html(todo[2] ?? ""), { checked: todo[1] !== " ", indent });
  const bullet = line.match(/^[-*•]\s+(.*)$/);
  if (bullet) return createBlock("bullet", html(bullet[1] ?? ""), { indent });
  const numbered = line.match(/^\d+[.)]\s+(.*)$/);
  if (numbered) return createBlock("numbered", html(numbered[1] ?? ""), { indent });
  const quote = line.match(/^>\s?(.*)$/);
  if (quote) return createBlock("quote", html(quote[1] ?? ""));
  if (/^(-{3,}|\*{3,})$/.test(line)) return createBlock("divider");
  const link = line.match(/^(?:\[[^\]]*\]\()?(https?:\/\/\S+?)\)?$/);
  const video = link?.[1] ? parseYouTube(link[1]) : null;
  if (video) return createBlock("video", "", { video });
  return createBlock("p", html(line));
}

function markdownToBlocks(text: string, lookup: MarkdownLookup = {}): WikiBlock[] {
  const blocks: WikiBlock[] = [];
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  for (let index = 0; index < lines.length; index++) {
    const raw = lines[index] ?? "";
    if (raw.trim().startsWith("```")) {
      const fence = readCodeFence(lines, index);
      blocks.push(fence.block);
      index = fence.end;
    } else if (raw.trim()) {
      blocks.push(lineToBlock(raw, lookup));
    }
  }
  return blocks;
}

export { inlineMarkdownToHtml, type MarkdownLookup, markdownToBlocks };
