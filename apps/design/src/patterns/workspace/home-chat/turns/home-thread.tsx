"use client";

import { Button } from "@locusgraph/components";
import { Pulse } from "@locusgraph/loop";
import { NotePencil as NewChatIcon } from "@phosphor-icons/react/ssr";
import type { HomeTurn } from "../home-chat-data";
import { AgentLabel, HomeAnswer } from "./home-answer";

type HomeThreadProps = {
  turns: HomeTurn[];
  thinking: boolean;
  streamingId: string | null;
  agentName: string;
  onNewChat: () => void;
};

const turnClassName =
  "mb-8 animate-[locus-enter-rise_260ms_var(--ease-locus-out)_both] motion-reduce:animate-none";

function HomeThread({ turns, thinking, streamingId, agentName, onNewChat }: HomeThreadProps) {
  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Button size="sm" variant="ghost" onClick={onNewChat}>
          <NewChatIcon weight="bold" aria-hidden />
          New chat
        </Button>
      </div>
      {turns.map((turn) => (
        <section
          key={turn.id}
          aria-label={turn.from === "you" ? "You asked" : `${agentName} answered`}
          className={turnClassName}
        >
          {turn.from === "you" ? (
            <>
              <p className="mb-1.5 text-xs text-faint">you</p>
              <p className="text-[0.95rem] leading-normal font-medium">{turn.text}</p>
            </>
          ) : (
            <HomeAnswer
              reply={turn.reply}
              streaming={turn.id === streamingId}
              agentName={agentName}
            />
          )}
        </section>
      ))}
      {thinking ? (
        <section className={turnClassName}>
          <AgentLabel name={agentName} />
          <Pulse variant="shimmer" label="Looking through the team's memory…" />
        </section>
      ) : null}
    </div>
  );
}

export { HomeThread, type HomeThreadProps };
