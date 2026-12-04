import { wikiBlockKinds } from "../../model/kinds";
import type { WikiPageRef, WikiPerson } from "../../model/types";

type WikiMenuKind = "slash" | "person" | "page";

type WikiMenu = {
  kind: WikiMenuKind;
  blockId: string;
  start: number;
  query: string;
  index: number;
  x: number;
  y: number;
  asBlock?: boolean;
};

type WikiMenuItem = {
  key: string;
  label: string;
  hint?: string;
  glyph?: string;
  shortcut?: string;
};

type WikiLookup = { people: WikiPerson[]; pages: WikiPageRef[] };

function matches(query: string, ...fields: (string | undefined)[]) {
  return !query || fields.some((field) => field?.toLowerCase().includes(query));
}

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function menuItemsFor(menu: WikiMenu | null, { people, pages }: WikiLookup): WikiMenuItem[] {
  if (!menu) return [];
  const query = menu.query.toLowerCase().trim();
  if (menu.kind === "slash") {
    return wikiBlockKinds
      .filter((kind) => matches(query, kind.label, kind.keywords))
      .map((kind) => ({
        key: kind.type,
        label: kind.label,
        hint: kind.hint,
        glyph: kind.glyph,
        shortcut: kind.shortcut,
      }));
  }
  if (menu.kind === "person") {
    return people
      .filter((person) => matches(query, person.name, person.id))
      .map((person) => ({
        key: person.id,
        label: person.name,
        hint: person.description,
        glyph: person.initials ?? initialsOf(person.name),
      }));
  }
  return pages
    .filter((page) => matches(query, page.title))
    .slice(0, 8)
    .map((page) => ({
      key: page.id,
      label: page.title || "Untitled",
      hint: "Page",
      glyph: page.icon,
    }));
}

const menuHeadings: Record<WikiMenuKind, string> = {
  slash: "Basic blocks",
  person: "People",
  page: "Link to page",
};

export {
  menuHeadings,
  menuItemsFor,
  type WikiLookup,
  type WikiMenu,
  type WikiMenuItem,
  type WikiMenuKind,
};
