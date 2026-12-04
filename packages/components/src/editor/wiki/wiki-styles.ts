import type { WikiBlockType, WikiGap } from "./model/types";

const gapClasses: Record<WikiGap, string> = {
  first: "",
  tight: "mt-[0.12em]",
  text: "mt-[0.6em]",
  block: "mt-[1em]",
  "after-heading": "mt-[0.45em]",
  heading: "",
};

const headingGapClasses: Partial<Record<WikiBlockType, string>> = {
  h1: "mt-[2.1em]",
  h2: "mt-[1.9em]",
  h3: "mt-[1.35em]",
};

function gapClass(gap: WikiGap, type: WikiBlockType) {
  return gap === "heading" ? (headingGapClasses[type] ?? "") : gapClasses[gap];
}

const textClasses: Partial<Record<WikiBlockType, string>> = {
  h1: "font-heading text-[1.75em] leading-tight font-semibold tracking-[-0.02em]",
  h2: "font-heading text-[1.32em] leading-snug font-semibold tracking-[-0.012em] in-data-columns:text-[1.2em]",
  h3: "font-heading text-[1.1em] leading-snug font-semibold",
  quote: "text-[1.04em]",
  code: "font-mono text-[0.86em] leading-[1.55] [tab-size:2] overflow-x-auto [&_code]:bg-transparent [&_code]:p-0",
  todo: "transition-[color,text-decoration-color] duration-150 ease-locus-out data-checked:text-faint data-checked:line-through data-checked:decoration-faint",
};

const bodyClasses: Partial<Record<WikiBlockType, string>> = {
  quote: "border-l-[3px] border-foreground pl-[0.9rem]",
  callout: "my-1 rounded-md bg-foreground/[0.045] py-[0.85rem] pr-4 pl-3",
  code: "my-1 rounded-md bg-foreground/5 px-4 pt-[1.6rem] pb-4",
};

const placeholderClasses = [
  "before:pointer-events-none before:absolute before:text-faint",
  "data-[empty=true]:before:content-[attr(data-placeholder)]",
  "data-[kind=p]:not-focus:not-data-sole:not-data-hint:before:content-none",
  "data-hint:not-focus:before:static data-hint:not-focus:before:opacity-75",
  "group-data-readonly/wiki:before:content-none",
].join(" ");

const inlineClasses = [
  "[&_code]:rounded-xs [&_code]:bg-foreground/8 [&_code]:px-[0.3em] [&_code]:py-[0.1em] [&_code]:font-mono [&_code]:text-[0.85em]",
  "[&_a]:underline [&_a]:decoration-foreground/35 [&_a]:underline-offset-2 [&_a]:transition-[text-decoration-color] [&_a]:duration-150",
  `[@media(hover:hover)_and_(pointer:fine)]:[&_a:hover]:decoration-current`,
  "[&_[data-mention]]:cursor-pointer [&_[data-mention]]:rounded-xs [&_[data-mention]]:px-[0.15em] [&_[data-mention]]:font-medium [&_[data-mention]]:text-muted-foreground [&_[data-mention]]:transition-colors [&_[data-mention]]:select-all",
  `[@media(hover:hover)_and_(pointer:fine)]:[&_[data-mention]:hover]:bg-foreground/6 [@media(hover:hover)_and_(pointer:fine)]:[&_[data-mention]:hover]:text-foreground`,
  "[&_[data-mention=page]]:underline [&_[data-mention=page]]:decoration-foreground/25 [&_[data-mention=page]]:underline-offset-2",
  "[&_[data-mention=page]]:before:text-[0.85em] [&_[data-mention=page]]:before:text-faint [&_[data-mention=page]]:before:content-['↗_']",
  "[&_::selection]:bg-interactive/20",
].join(" ");

const smallControl = `rounded-sm text-faint transition-[background-color,color,scale] duration-150 ease-locus-out locus-focus-ring active:not-disabled:scale-[0.97] motion-reduce:active:scale-100 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground/6 [@media(hover:hover)_and_(pointer:fine)]:hover:text-muted-foreground`;

const menuSurface = "z-50 rounded-md border bg-popover p-1 text-popover-foreground";

const menuItem =
  "flex w-full cursor-default items-center gap-2.5 rounded-sm px-2 py-1.5 text-left text-sm outline-hidden select-none aria-selected:bg-accent aria-selected:text-accent-foreground";

export {
  bodyClasses,
  gapClass,
  inlineClasses,
  menuItem,
  menuSurface,
  placeholderClasses,
  smallControl,
  textClasses,
};
