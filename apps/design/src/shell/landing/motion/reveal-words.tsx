import { cn } from "@locusgraph/components";
import { type CSSProperties, Fragment } from "react";

type RevealWordsProps = {
  text: string;
  start?: number;
  className?: string;
};

type KeyedLetter = { letter: string; key: string; at: number };

type KeyedWord = { key: string; letters: KeyedLetter[] };

function keyedWords(text: string, start = 0): KeyedWord[] {
  const seen = new Map<string, number>();
  let at = start;
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      const count = (seen.get(word) ?? 0) + 1;
      seen.set(word, count);
      const letters = Array.from(word, (letter, position) => ({
        letter,
        key: `${position}-${letter}`,
        at: at + position,
      }));
      at += letters.length;
      return { key: `${word}-${count}`, letters };
    });
}

export function letterCount(text: string) {
  return text.replace(/\s+/g, "").length;
}

export function RevealWords({ text, start = 0, className }: RevealWordsProps) {
  const words = keyedWords(text, start);
  return words.map(({ key, letters }, index) => (
    <Fragment key={key}>
      <span className={cn("reveal-word", className)}>
        {letters.map((item) => (
          <span
            key={item.key}
            className="reveal-letter"
            style={{ "--i": item.at } as CSSProperties}
          >
            {item.letter}
          </span>
        ))}
      </span>
      {index < words.length - 1 && " "}
    </Fragment>
  ));
}
