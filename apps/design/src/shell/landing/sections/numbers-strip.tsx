import type { CSSProperties } from "react";
import { libraryEntries } from "../../nav/libraries";
import { revealAt, useReveal } from "../motion/use-reveal";

type Figure = { value: number; label: string; tint: string };

function countOf(id: Parameters<typeof libraryEntries>[0]) {
  return libraryEntries(id).length;
}

function figures(): Figure[] {
  return [
    {
      value: countOf("components"),
      label: "Components.",
      tint: "#0078d4",
    },
    {
      value: countOf("loop"),
      label: "Parts for agents.",
      tint: "var(--brand-brush)",
    },
    { value: 13, label: "Product blocks.", tint: "#10a37f" },
    { value: countOf("marketing"), label: "Landing sections.", tint: "#7c6cf0" },
  ];
}

const squareKeys = Array.from({ length: 120 }, (_, index) => `square-${index}`);

function CountSquares({ value, column }: { value: number; column: number }) {
  return (
    <span aria-hidden className="flex max-w-44 flex-wrap gap-[3px]">
      {squareKeys.slice(0, value).map((key, index) => (
        <span
          key={key}
          className="reveal-square size-1.5 bg-[var(--figure-tint)]"
          style={{ "--i": index, "--col": column } as CSSProperties}
        />
      ))}
    </span>
  );
}

export function NumbersStrip() {
  const ref = useReveal<HTMLElement>();
  return (
    <section
      ref={ref}
      data-reveal
      aria-label="What ships"
      className="mx-auto w-full max-w-5xl px-4 sm:px-10"
    >
      <ul className="grid grid-cols-2 border-y lg:grid-cols-4 lg:divide-x">
        {figures().map((figure, column) => (
          <li
            key={figure.label}
            className="landing-figure reveal-item flex flex-col justify-end gap-4 px-2 py-8 sm:px-6"
            style={{ ...revealAt(0, column), "--figure-tint": figure.tint } as CSSProperties}
          >
            <CountSquares value={figure.value} column={column} />
            <span className="flex flex-col gap-1.5">
              <span className="font-heading text-6xl leading-none font-light tracking-[-0.04em] tabular-nums">
                {figure.value}
              </span>
              <span className="max-w-48 text-sm text-pretty text-muted-foreground">
                {figure.label}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
