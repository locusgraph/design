import type { ApprovalDecision } from "@locusgraph/loop";
import { useEffect, useRef, useState } from "react";
import { type AskApproval, answerFor } from "./ask-script";

type AskItem =
  | { id: string; kind: "user"; text: string }
  | { id: string; kind: "thinking"; label: string }
  | { id: string; kind: "agent"; text: string; streaming: boolean }
  | { id: string; kind: "approval"; approval: AskApproval; decision?: ApprovalDecision };

type AskPhase = "ready" | "thinking" | "streaming";

type AskLog = { id: string; title: string; decision: ApprovalDecision };

const thinkFor = 1100;
const tokenEvery = 34;

function tokensOf(text: string) {
  return text.split(/(\s+)/).filter(Boolean);
}

export function useAskDemo(onLog: (entry: AskLog) => void) {
  const [threads, setThreads] = useState<Record<string, AskItem[]>>({});
  const [phase, setPhase] = useState<AskPhase>("ready");
  const timers = useRef<number[]>([]);
  const count = useRef(0);
  const runningIn = useRef<string | null>(null);

  useEffect(() => () => timers.current.forEach((timer) => clearTimeout(timer)), []);

  const later = (run: () => void, wait: number) => {
    timers.current.push(window.setTimeout(run, wait));
  };

  const update = (sessionId: string, change: (items: AskItem[]) => AskItem[]) =>
    setThreads((current) => ({ ...current, [sessionId]: change(current[sessionId] ?? []) }));

  const nextId = (kind: string) => {
    count.current += 1;
    return `ask-${kind}-${count.current}`;
  };

  const settle = (sessionId: string) => {
    update(sessionId, (items) =>
      items.map((item) => (item.kind === "agent" ? { ...item, streaming: false } : item))
    );
    runningIn.current = null;
    setPhase("ready");
  };

  const stream = (sessionId: string, agentId: string, text: string, approval?: AskApproval) => {
    const tokens = tokensOf(text);
    tokens.forEach((_, index) => {
      later(() => {
        const shown = tokens.slice(0, index + 1).join("");
        update(sessionId, (items) =>
          items.map((item) => (item.id === agentId ? { ...item, text: shown } : item))
        );
      }, index * tokenEvery);
    });
    later(
      () => {
        settle(sessionId);
        if (approval) {
          update(sessionId, (items) => [
            ...items,
            { id: nextId("approval"), kind: "approval", approval },
          ]);
        }
      },
      tokens.length * tokenEvery + 120
    );
  };

  const send = (sessionId: string, text: string) => {
    const answer = answerFor(text);
    const thinkingId = nextId("thinking");
    const agentId = nextId("agent");
    update(sessionId, (items) => [
      ...items,
      { id: nextId("user"), kind: "user", text },
      { id: thinkingId, kind: "thinking", label: answer.thinking },
    ]);
    runningIn.current = sessionId;
    setPhase("thinking");
    later(() => {
      update(sessionId, (items) => [
        ...items.filter((item) => item.id !== thinkingId),
        { id: agentId, kind: "agent", text: "", streaming: true },
      ]);
      setPhase("streaming");
      stream(sessionId, agentId, answer.reply, answer.approval);
    }, thinkFor);
  };

  const stop = (sessionId: string) => {
    const running = runningIn.current ?? sessionId;
    timers.current.forEach((timer) => clearTimeout(timer));
    timers.current = [];
    update(running, (items) => items.filter((item) => item.kind !== "thinking"));
    settle(running);
  };

  const decide = (sessionId: string, itemId: string, approved: boolean) => {
    const decision: ApprovalDecision = { approved, by: "You", at: Date.now() };
    const item = threads[sessionId]?.find((entry) => entry.id === itemId);
    update(sessionId, (items) =>
      items.map((entry) => (entry.id === itemId ? { ...entry, decision } : entry))
    );
    if (item?.kind !== "approval") return;
    onLog({ id: itemId, title: item.approval.actionLabel, decision });
    const reply = approved ? item.approval.done : "Okay, I left it alone. Nothing changed.";
    const agentId = nextId("agent");
    runningIn.current = sessionId;
    later(() => {
      update(sessionId, (items) => [
        ...items,
        { id: agentId, kind: "agent", text: "", streaming: true },
      ]);
      setPhase("streaming");
      stream(sessionId, agentId, reply);
    }, 420);
  };

  return { threads, phase, send, stop, decide };
}

export type { AskItem, AskLog, AskPhase };
