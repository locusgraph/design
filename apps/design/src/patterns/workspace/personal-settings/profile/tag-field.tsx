"use client";

import { Field, FieldDescription, FieldLabel } from "@locusgraph/components";
import { X as XIcon } from "@phosphor-icons/react/ssr";
import * as React from "react";

type TagFieldProps = {
  id: string;
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  placeholder: string;
  description?: string;
};

function TagField({ id, label, value, onChange, placeholder, description }: TagFieldProps) {
  const [draft, setDraft] = React.useState("");
  const commit = () => {
    const tag = draft.trim().replace(/,$/, "");
    const known = value.some((entry) => entry.toLowerCase() === tag.toLowerCase());
    if (tag && !known) onChange([...value, tag]);
    setDraft("");
  };

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="flex flex-wrap items-center gap-1.5 rounded-md border border-input bg-background px-2 py-1.5 focus-within:ring-2 focus-within:ring-ring/30">
        {value.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-pill bg-muted py-0.5 pr-1 pl-2.5 text-xs"
          >
            {tag}
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              onClick={() => onChange(value.filter((entry) => entry !== tag))}
              className="rounded-pill p-0.5 text-faint locus-focus-ring [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground"
            >
              <XIcon weight="bold" aria-hidden className="size-3" />
            </button>
          </span>
        ))}
        <input
          id={id}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === ",") {
              event.preventDefault();
              commit();
            } else if (event.key === "Backspace" && !draft && value.length) {
              onChange(value.slice(0, -1));
            }
          }}
          onBlur={commit}
          placeholder={value.length ? "" : placeholder}
          className="min-w-24 flex-1 bg-transparent py-0.5 text-base outline-none placeholder:text-faint sm:text-sm"
        />
      </div>
      {description ? <FieldDescription>{description}</FieldDescription> : null}
    </Field>
  );
}

export { TagField, type TagFieldProps };
