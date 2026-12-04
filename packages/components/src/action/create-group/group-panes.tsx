"use client";

import { Check as CheckIcon, PencilSimple as PencilIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { cn } from "../../cn";
import { RollingText } from "../../motion/rolling-text";
import { type GroupColor, type GroupPerson, initialsOf, personColor } from "./create-group-parts";

function paneClasses(shown: boolean) {
  return cn(
    "w-full transition-[opacity,filter,scale] ease-locus-out motion-reduce:transition-opacity",
    shown
      ? "delay-100 duration-200"
      : "pointer-events-none absolute inset-x-0 top-0 scale-[0.99] opacity-0 blur-[2px] duration-150 motion-reduce:scale-100 motion-reduce:blur-none"
  );
}

function PersonRow({
  person,
  picked,
  onToggle,
}: {
  person: GroupPerson;
  picked: boolean;
  onToggle: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        aria-pressed={picked}
        onClick={onToggle}
        className="flex w-full items-center gap-3 rounded-md px-2 py-1.5 text-left locus-focus-ring-inset transition-colors duration-150 ease-locus-out active:bg-accent [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent/50"
      >
        <span
          data-avatar-source={person.id}
          aria-hidden
          className="flex size-control-sm shrink-0 items-center justify-center rounded-pill text-xs font-semibold text-foreground/70"
          style={{ backgroundColor: personColor(person) }}
        >
          {initialsOf(person.name, person.initials)}
        </span>
        <span className="flex min-w-0 flex-1 items-baseline gap-2">
          <span className="truncate text-sm font-medium">{person.name}</span>
          {person.team ? (
            <span className="truncate text-xs text-muted-foreground">{person.team}</span>
          ) : null}
        </span>
        <span
          aria-hidden
          className={cn(
            "flex size-4.5 shrink-0 items-center justify-center rounded-pill ring-1 transition-[background-color,box-shadow] duration-200 ease-locus-out",
            picked ? "bg-foreground text-background ring-foreground" : "ring-input"
          )}
        >
          <CheckIcon
            weight="bold"
            className={cn(
              "size-2.5 transition-[opacity,scale,filter] duration-200 ease-locus-out motion-reduce:transition-opacity",
              !picked &&
                "scale-50 opacity-0 blur-[1px] motion-reduce:scale-100 motion-reduce:blur-none"
            )}
          />
        </span>
      </button>
    </li>
  );
}

type PeoplePaneProps = {
  paneRef: React.Ref<HTMLDivElement>;
  shown: boolean;
  people: GroupPerson[];
  picked: string[];
  onToggle: (id: string) => void;
  revealKey: number;
};

function PeoplePane({ paneRef, shown, people, picked, onToggle, revealKey }: PeoplePaneProps) {
  return (
    <div ref={paneRef} inert={!shown} className={paneClasses(shown)}>
      <ul
        key={revealKey}
        aria-label="People"
        className="flex max-h-72 flex-col overflow-y-auto p-1 locus-stagger-children"
      >
        {people.map((person) => (
          <PersonRow
            key={person.id}
            person={person}
            picked={picked.includes(person.id)}
            onToggle={() => onToggle(person.id)}
          />
        ))}
      </ul>
    </div>
  );
}

type NamePaneProps = {
  paneRef: React.Ref<HTMLDivElement>;
  inputRef: React.Ref<HTMLInputElement>;
  shown: boolean;
  busy: boolean;
  name: string;
  onNameChange: (name: string) => void;
  onSubmit: () => void;
  colors: GroupColor[];
  color: number;
  onColorChange: (index: number) => void;
  placeholder: string;
};

function NamePane(props: NamePaneProps) {
  const { paneRef, inputRef, shown, busy, name, colors, color, placeholder } = props;
  const initials = initialsOf(name);
  return (
    <div ref={paneRef} inert={!shown || busy} className={paneClasses(shown)}>
      <div className="flex flex-col gap-3 px-3 pt-3 pb-3.5">
        <label className="flex h-control items-center gap-2 rounded-pill border border-input pr-1 pl-3.5 transition-colors duration-150 focus-within:border-ring dark:bg-input/30">
          <PencilIcon weight="bold" aria-hidden className="size-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            value={name}
            maxLength={40}
            placeholder={placeholder}
            aria-label={placeholder}
            onChange={(event) => props.onNameChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") props.onSubmit();
            }}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <span
            aria-hidden
            className="flex size-control-xs shrink-0 items-center justify-center rounded-pill text-3xs font-semibold text-foreground/70 transition-[background-color] duration-300 ease-locus-out"
            style={{ backgroundColor: colors[color]?.value }}
          >
            <RollingText text={initials} direction={1} />
          </span>
        </label>
        <div role="radiogroup" aria-label="Colour" className="flex justify-between px-1">
          {colors.map((swatch, index) => (
            <button
              key={swatch.name}
              type="button"
              role="radio"
              aria-checked={index === color}
              aria-label={swatch.name}
              onClick={() => props.onColorChange(index)}
              className={cn(
                "size-6 rounded-pill outline-none ring-offset-2 ring-offset-surface transition-[box-shadow,scale] duration-200 ease-locus-out focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.96] motion-reduce:active:scale-100",
                index === color && "ring-1 ring-foreground"
              )}
              style={{ backgroundColor: swatch.value }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export { NamePane, PeoplePane };
