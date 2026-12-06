"use client";

import * as React from "react";
import {
  type HomeRow,
  type HomeTurn,
  replyTo,
  sampleHistory,
  samplePrompts,
  sampleToday,
} from "./home-chat/home-chat-data";
import { HomeComposer } from "./home-chat/home-composer";
import { HomeWelcome } from "./home-chat/home-welcome";
import { HomeThread } from "./home-chat/turns/home-thread";

export type HomeChatPageProps = {
  name?: string;
  agentName?: string;
  now?: Date;
  locale?: string;
  today?: HomeRow[];
  history?: string[];
  examples?: string[];
  initialTurns?: HomeTurn[];
};

const sampleNow = new Date("2026-12-03T13:10:00");

function thinkingTime(question: string) {
  return 520 + Math.min(question.length * 6, 380);
}

function useHomeSession(initialTurns: HomeTurn[], initialHistory: string[]) {
  const [turns, setTurns] = React.useState(initialTurns);
  const [history, setHistory] = React.useState(initialHistory);
  const [thinking, setThinking] = React.useState(false);
  const [streamingId, setStreamingId] = React.useState<string | null>(null);
  const pending = React.useRef<number | undefined>(undefined);
  React.useEffect(() => () => window.clearTimeout(pending.current), []);

  const ask = (question: string) => {
    setTurns((current) => [...current, { id: crypto.randomUUID(), from: "you", text: question }]);
    setThinking(true);
    pending.current = window.setTimeout(() => {
      const id = crypto.randomUUID();
      setStreamingId(id);
      setTurns((current) => [...current, { id, from: "agent", reply: replyTo(question) }]);
      setThinking(false);
    }, thinkingTime(question));
  };
  const newChat = () => {
    const firstQuestion = turns.find((turn) => turn.from === "you");
    if (firstQuestion?.from === "you") {
      setHistory((current) => [
        firstQuestion.text,
        ...current.filter((entry) => entry !== firstQuestion.text),
      ]);
    }
    window.clearTimeout(pending.current);
    setThinking(false);
    setTurns([]);
  };
  const reopen = (question: string) => {
    setHistory((current) => current.filter((entry) => entry !== question));
    setStreamingId(null);
    setTurns([
      { id: `${question}-asked`, from: "you", text: question },
      { id: `${question}-answer`, from: "agent", reply: replyTo(question) },
    ]);
  };
  return { turns, history, thinking, streamingId, ask, newChat, reopen };
}

export function HomeChatPage({
  name = "Pema",
  agentName = "locus",
  now = sampleNow,
  locale = "en-GB",
  today = sampleToday,
  history: initialHistory = sampleHistory,
  examples = samplePrompts,
  initialTurns = [],
}: HomeChatPageProps) {
  const session = useHomeSession(initialTurns, initialHistory);
  const welcome = session.turns.length === 0;

  return (
    <div
      data-chat={welcome ? undefined : ""}
      className="flex min-h-[44rem] w-full flex-col bg-background"
    >
      <div className="mx-auto w-full max-w-160 flex-1 px-1 pt-14 pb-8 in-data-chat:pt-5">
        {welcome ? (
          <HomeWelcome
            name={name}
            now={now}
            locale={locale}
            today={today}
            history={session.history}
            onReopen={session.reopen}
          />
        ) : (
          <HomeThread
            turns={session.turns}
            thinking={session.thinking}
            streamingId={session.streamingId}
            agentName={agentName}
            onNewChat={session.newChat}
          />
        )}
      </div>
      <div className="sticky bottom-0 bg-linear-to-t from-background from-70% to-transparent px-1 pt-6 pb-4">
        <HomeComposer
          examples={examples}
          welcome={welcome}
          busy={session.thinking}
          label={`Ask ${agentName}`}
          onAsk={session.ask}
        />
      </div>
    </div>
  );
}
