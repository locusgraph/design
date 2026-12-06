import { cn } from "@locusgraph/components";
import type { CSSProperties } from "react";
import { letterCount, RevealWords } from "../motion/reveal-words";
import { useReveal } from "../motion/use-reveal";

type StatementProps = {
  lead: string;
  accent?: string;
  rest?: string;
  id?: string;
  className?: string;
};

function splitLead(lead: string, accent?: string) {
  const at = accent ? lead.indexOf(accent) : -1;
  if (!accent || at < 0) return { before: lead, accent: "", after: "" };
  return { before: lead.slice(0, at), accent, after: lead.slice(at + accent.length) };
}

function AccentWords({ text, start }: { text: string; start: number }) {
  if (!text) return null;
  return (
    <span
      className="statement-accent"
      style={{ "--accent-at": start + letterCount(text) } as CSSProperties}
    >
      <RevealWords text={text} start={start} />
    </span>
  );
}

function gap(text: string, side: "start" | "end") {
  const pattern = side === "start" ? /^\s/ : /\s$/;
  return pattern.test(text) ? " " : "";
}

export function Statement({ lead, accent, rest, id, className }: StatementProps) {
  const ref = useReveal<HTMLHeadingElement>();
  const parts = splitLead(lead, accent);
  const afterStart = letterCount(parts.before) + letterCount(parts.accent);
  const restStart = afterStart + letterCount(parts.after);
  return (
    <h2
      ref={ref}
      id={id}
      data-reveal
      className={cn(
        "mx-auto w-full max-w-3xl px-6 font-heading text-[1.75rem] leading-[1.18] font-normal tracking-[-0.025em] text-pretty sm:text-[2.15rem]",
        className
      )}
    >
      <RevealWords text={parts.before} />
      {gap(parts.before, "end")}
      <AccentWords text={parts.accent} start={letterCount(parts.before)} />
      {gap(parts.after, "start")}
      <RevealWords text={parts.after} start={afterStart} />
      {rest && (
        <span className="text-muted-foreground">
          {" "}
          <RevealWords text={rest} start={restStart} />
        </span>
      )}
    </h2>
  );
}
