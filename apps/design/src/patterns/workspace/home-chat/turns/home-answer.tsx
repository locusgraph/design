"use client";

import { LocusGraphMark } from "@locusgraph/brand";
import { Button, cn } from "@locusgraph/components";
import { ArrowRight as ArrowRightIcon } from "@phosphor-icons/react/ssr";
import type { HomeReply } from "../home-chat-data";
import { HomePeople, HomeRows } from "../home-rows";
import { useWordStream } from "../use-typewriter";

type HomeAnswerProps = { reply: HomeReply; streaming: boolean; agentName: string };

function wordsOf(paragraphs: string[]) {
  return paragraphs.map((paragraph) => paragraph.split(/\s+/).filter(Boolean));
}

function visibleParagraphs(paragraphs: string[][], shown: number) {
  let left = shown;
  return paragraphs.flatMap((words) => {
    const take = Math.max(0, Math.min(words.length, left));
    left -= take;
    return take > 0 ? [words.slice(0, take).join(" ")] : [];
  });
}

function AgentLabel({ name }: { name: string }) {
  return (
    <p className="mb-1.5 flex items-center gap-1.5 text-xs text-faint">
      <LocusGraphMark aria-hidden className="size-4 text-foreground" />
      {name}
    </p>
  );
}

function HomeAnswer({ reply, streaming, agentName }: HomeAnswerProps) {
  const paragraphs = wordsOf(reply.text);
  const total = paragraphs.reduce((sum, words) => sum + words.length, 0);
  const shown = useWordStream(total, streaming);
  const done = shown >= total;
  const lines = visibleParagraphs(paragraphs, shown);

  return (
    <>
      <AgentLabel name={agentName} />
      <div
        data-streaming={done ? undefined : ""}
        aria-busy={!done}
        className="flex flex-col gap-3 text-[0.95rem] leading-relaxed"
      >
        {lines.map((line, index) => (
          <p
            key={reply.text[index]}
            className={cn(
              "text-pretty text-foreground/90",
              !done &&
                index === lines.length - 1 &&
                "after:ml-0.5 after:inline-block after:h-[1em] after:w-[1.5px] after:translate-y-[0.12em] after:animate-pulse after:bg-memory motion-reduce:after:animate-none"
            )}
          >
            {line}
          </p>
        ))}
        {done ? (
          <div className="flex animate-[locus-enter-rise_300ms_var(--ease-locus-out)_80ms_both] flex-col gap-3 motion-reduce:animate-none">
            {reply.people?.length ? <HomePeople people={reply.people} /> : null}
            {reply.rows?.length ? <HomeRows rows={reply.rows} /> : null}
            {reply.actions?.length ? (
              <div className="flex flex-wrap gap-2">
                {reply.actions.map((action) => (
                  <Button key={action} size="sm" variant="outline">
                    {action}
                    <ArrowRightIcon weight="bold" aria-hidden />
                  </Button>
                ))}
              </div>
            ) : null}
            {reply.followUp ? <p className="text-muted-foreground">{reply.followUp}</p> : null}
          </div>
        ) : null}
      </div>
    </>
  );
}

export { AgentLabel, HomeAnswer, type HomeAnswerProps };
