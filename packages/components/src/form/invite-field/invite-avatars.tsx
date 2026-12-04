"use client";

import { cn } from "../../cn";

type InvitePerson = { id: string; name: string; initials?: string };

const tints = [
  "bg-[color-mix(in_oklch,var(--locus-warn)_16%,var(--locus-surface))]",
  "bg-[color-mix(in_oklch,var(--locus-good)_16%,var(--locus-surface))]",
  "bg-[color-mix(in_oklch,var(--locus-memory,var(--locus-faint))_18%,var(--locus-surface))]",
  "bg-[color-mix(in_oklch,var(--locus-destructive)_12%,var(--locus-surface))]",
];

function initialsOf(person: InvitePerson) {
  if (person.initials) return person.initials;
  return person.name
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 1)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function InviteAvatars({
  people,
  open,
  max,
}: {
  people: InvitePerson[];
  open: boolean;
  max: number;
}) {
  const shown = people.slice(0, max);
  return (
    <ul aria-label={`${people.length} people`} className="flex items-center pl-1">
      {shown.map((person, index) => (
        <li
          key={person.id}
          title={person.name}
          className={cn(
            "flex size-control shrink-0 items-center justify-center rounded-pill text-xs font-medium text-foreground/70 ring-2 ring-surface transition-[margin,opacity,scale,filter] duration-[280ms] ease-locus-out starting:scale-50 starting:opacity-0 starting:blur-[4px] motion-reduce:starting:scale-100 motion-reduce:starting:blur-none",
            tints[index % tints.length],
            index > 0 && (open ? "-ml-6" : "-ml-3")
          )}
          style={{ zIndex: max - index }}
        >
          <span aria-hidden>{initialsOf(person)}</span>
          <span className="sr-only">{person.name}</span>
        </li>
      ))}
    </ul>
  );
}

export { InviteAvatars, type InvitePerson };
