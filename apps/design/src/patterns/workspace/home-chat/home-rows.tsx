import { Avatar, AvatarFallback } from "@locusgraph/components";
import type * as React from "react";
import type { HomePerson, HomeRow } from "./home-chat-data";

const rowLinkClassName =
  "-mx-2 flex items-center gap-3 rounded-md px-2 py-2 text-sm locus-focus-ring transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[color-mix(in_oklab,var(--locus-foreground)_5%,transparent)]";

function HomeRows({ rows, label }: { rows: HomeRow[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-col">
      {rows.map((row) => (
        <li key={row.id}>
          <a href={`#${row.id}`} className={rowLinkClassName}>
            <span
              aria-hidden
              data-urgent={row.urgent ? "" : undefined}
              className="size-1.5 flex-none rounded-pill bg-border ring-1 ring-foreground/20 data-urgent:bg-warn data-urgent:ring-0"
            />
            <span className="min-w-0 flex-1 truncate">{row.title}</span>
            <span className="ml-auto flex-none text-xs text-faint">{row.meta}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function HomePeople({ people }: { people: HomePerson[] }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(9.5rem,11rem))] gap-3">
      {people.map((person) => (
        <li key={person.name}>
          <button
            type="button"
            className="flex w-full flex-col items-start gap-0.5 border border-border p-3.5 text-left locus-focus-ring transition-[border-color,transform] duration-150 ease-locus-out active:scale-[0.98] motion-reduce:active:scale-100 [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground/30"
          >
            <Avatar className="mb-3 size-9">
              <AvatarFallback className="text-xs">{person.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">{person.name}</span>
            <span className="text-[0.8125rem] leading-snug text-muted-foreground">
              {person.line}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function HomeSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-11">
      <h2 id={id} className="mb-2.5 text-xs font-medium tracking-[0.01em] text-faint">
        {title}
      </h2>
      {children}
    </section>
  );
}

export { HomePeople, HomeRows, HomeSection };
