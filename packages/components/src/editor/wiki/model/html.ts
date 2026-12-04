import type { WikiMentionKind } from "./types";

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function mentionHtml(kind: WikiMentionKind, id: string, label: string) {
  const text = kind === "person" ? `@${label}` : label;
  return `<span data-mention="${kind}" data-id="${escapeHtml(id)}" contenteditable="false">${escapeHtml(text)}</span>`;
}

function isMentionKind(value: string | undefined): value is WikiMentionKind {
  return value === "person" || value === "page";
}

const inlineTags = new Set(["B", "STRONG", "I", "EM", "U", "S", "STRIKE", "CODE", "A", "BR"]);

function sanitizeElement(element: HTMLElement, walk: (node: Node) => string) {
  const mention = element.dataset.mention;
  if (isMentionKind(mention)) {
    return mentionHtml(
      mention,
      element.dataset.id ?? "",
      (element.textContent ?? "").replace(/^@/, "")
    );
  }
  if (!inlineTags.has(element.tagName)) return walk(element);
  const tag = element.tagName.toLowerCase();
  if (tag === "br") return "<br>";
  if (tag !== "a") return `<${tag}>${walk(element)}</${tag}>`;
  const href = element.getAttribute("href") ?? "";
  return /^(https?:|mailto:|#)/.test(href)
    ? `<a href="${escapeHtml(href)}">${walk(element)}</a>`
    : walk(element);
}

function sanitizeHtml(html: string) {
  const template = document.createElement("template");
  template.innerHTML = html;
  const walk = (node: Node): string => {
    let out = "";
    for (const child of node.childNodes) {
      if (child.nodeType === Node.TEXT_NODE) out += escapeHtml(child.textContent ?? "");
      else if (child instanceof HTMLElement) out += sanitizeElement(child, walk);
    }
    return out;
  };
  return walk(template.content);
}

function htmlToText(html: string) {
  const template = document.createElement("template");
  template.innerHTML = html.replace(/<br\s*\/?>/g, "\n");
  return (template.content.textContent ?? "").replace(/​/g, "");
}

function cleanHtml(html: string) {
  if (html.includes("data-mention")) return html;
  return html === "<br>" || html.replace(/<[^>]+>/g, "") === "" ? "" : html;
}

export { cleanHtml, escapeHtml, htmlToText, isMentionKind, mentionHtml, sanitizeHtml };
