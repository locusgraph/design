import { htmlToText } from "../html";
import type { WikiBlock, WikiPageRef } from "../types";
import { youTubeUrl } from "../youtube";

const wrappers: Record<string, (inner: string, element: HTMLElement) => string> = {
  B: (inner) => (inner.trim() ? `**${inner}**` : inner),
  STRONG: (inner) => (inner.trim() ? `**${inner}**` : inner),
  I: (inner) => (inner.trim() ? `*${inner}*` : inner),
  EM: (inner) => (inner.trim() ? `*${inner}*` : inner),
  S: (inner) => `~~${inner}~~`,
  STRIKE: (inner) => `~~${inner}~~`,
  CODE: (inner) => `\`${inner}\``,
  U: (inner) => `<u>${inner}</u>`,
  A: (inner, element) => `[${inner}](${element.getAttribute("href") ?? ""})`,
  BR: () => "  \n",
};

function elementToMarkdown(element: HTMLElement, inner: string, pages: WikiPageRef[]) {
  if (element.dataset.mention === "page") {
    const title = pages.find((page) => page.id === element.dataset.id)?.title;
    return `[[${title ?? element.textContent ?? ""}]]`;
  }
  if (element.dataset.mention === "person") return element.textContent ?? "";
  const wrap = wrappers[element.tagName];
  return wrap ? wrap(inner, element) : inner;
}

function inlineHtmlToMarkdown(html: string, pages: WikiPageRef[] = []) {
  const template = document.createElement("template");
  template.innerHTML = html;
  const walk = (node: Node): string => {
    let out = "";
    for (const child of node.childNodes) {
      if (child.nodeType === Node.TEXT_NODE) out += child.textContent ?? "";
      else if (child instanceof HTMLElement) out += elementToMarkdown(child, walk(child), pages);
    }
    return out;
  };
  return walk(template.content).replace(/ /g, " ").replace(/​/g, "");
}

const listLike = new Set(["bullet", "numbered", "todo", "toggle", "link"]);

function hasContent(block: WikiBlock) {
  if (["divider", "pages", "code", "link"].includes(block.type)) return true;
  if (block.type === "video") return !!block.video;
  return !!htmlToText(block.html).trim() || block.html.includes("data-mention");
}

function blockToMarkdown(block: WikiBlock, text: string, number: number, pages: WikiPageRef[]) {
  const pad = "  ".repeat(block.indent ?? 0);
  switch (block.type) {
    case "h1":
      return `# ${text}`;
    case "h2":
      return `## ${text}`;
    case "h3":
      return `### ${text}`;
    case "bullet":
    case "toggle":
      return `${pad}- ${text}`;
    case "numbered":
      return `${pad}${number}. ${text}`;
    case "todo":
      return `${pad}- [${block.checked ? "x" : " "}] ${text}`;
    case "quote":
      return `> ${text}`;
    case "callout":
      return `> ${block.emoji ?? "💡"} ${text}`;
    case "code":
      return ["```", htmlToText(block.html), "```"].join("\n");
    case "divider":
      return "---";
    case "link":
      return `${pad}- [[${pages.find((page) => page.id === block.pageId)?.title || "Untitled"}]]`;
    case "video":
      return block.video ? `[▶ Video](${youTubeUrl(block.video)})` : "";
    case "pages":
      return "";
    default:
      return text;
  }
}

function blocksToMarkdown(doc: WikiBlock[], pages: WikiPageRef[] = [], title?: string) {
  const lines: string[] = title ? [`# ${title}`, ""] : [];
  const counters: number[] = [];
  const blocks = doc.filter(hasContent);
  blocks.forEach((block, index) => {
    const indent = block.indent ?? 0;
    counters.length = indent + 1;
    counters[indent] = block.type === "numbered" ? (counters[indent] ?? 0) + 1 : 0;
    const previous = blocks[index - 1];
    if (previous && !(listLike.has(previous.type) && listLike.has(block.type))) lines.push("");
    const text = inlineHtmlToMarkdown(block.html, pages);
    lines.push(blockToMarkdown(block, text, counters[indent] ?? 1, pages));
  });
  return `${lines
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trimEnd()}\n`;
}

export { blocksToMarkdown, inlineHtmlToMarkdown };
