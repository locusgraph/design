import { LocusGraphMotion, type MarkMotionState } from "@locusgraph/brand";
import { type ApprovalDecision, DecisionLog, type DecisionLogEntry } from "@locusgraph/loop";
import { useState } from "react";
import { revealAt, useReveal } from "../motion/use-reveal";
import { type AskPhase, useAskDemo } from "./ask/use-ask-demo";
import { RayField } from "./rays/ray-field";
import type { StageSession } from "./sessions/session-data";
import { StageSessions, sessionsAfter } from "./sessions/stage-sessions";
import { earlierDecisions } from "./stage-data";
import { StageThread } from "./stage-thread";

function markStateOf(
  session: StageSession,
  decision: ApprovalDecision | undefined,
  phase: AskPhase
): MarkMotionState {
  if (phase === "thinking") return "thinking";
  if (phase === "streaming") return "processing";
  if (session.id !== "invoice") return session.mark;
  if (!decision) return "processing";
  return decision.approved ? "success" : "error";
}

type StageBarProps = {
  session: StageSession;
  decision?: ApprovalDecision;
  phase: AskPhase;
  onReset: () => void;
};

function StageBar({ session, decision, phase, onReset }: StageBarProps) {
  return (
    <div className="flex h-10 items-center gap-3 border-b px-4 text-sm">
      <LocusGraphMotion
        state={markStateOf(session, decision, phase)}
        size={16}
        className="text-foreground"
      />
      <span className="truncate font-medium">{session.title}</span>
      <span className="hidden text-faint sm:inline">Billing agent</span>
      {decision && (
        <button
          type="button"
          onClick={onReset}
          className="ml-auto font-mono text-xs text-muted-foreground locus-focus-ring hover:text-foreground line-link"
        >
          Reset demo
        </button>
      )}
    </div>
  );
}

export function HeroStage() {
  const [decision, setDecision] = useState<ApprovalDecision>();
  const [activeId, setActiveId] = useState("invoice");
  const sessions = sessionsAfter(Boolean(decision));
  const active = sessions.find((session) => session.id === activeId) ?? sessions[0]!;
  const [asked, setAsked] = useState<DecisionLogEntry[]>([]);
  const ask = useAskDemo((entry) => setAsked((current) => [...current, entry]));
  const decide = (approved: boolean) => setDecision({ approved, by: "You", at: Date.now() });
  const invoiceEntry = decision ? [{ id: "stage-send", title: "Send INV-2041", decision }] : [];
  const entries = [...earlierDecisions, ...invoiceEntry, ...asked];
  const reveal = useReveal<HTMLElement>({ onLoad: true });
  return (
    <section
      ref={reveal}
      data-reveal
      aria-label="Loop in a product"
      className="landing-bleed relative pt-16 pb-16 sm:pt-24"
    >
      <RayField />
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-10">
        <div
          style={revealAt(820)}
          className="reveal-rise flex h-[45rem] flex-col overflow-hidden bg-surface shadow-[var(--locus-overlay-shadow)] ring-1 ring-border"
        >
          <StageBar
            session={active}
            decision={decision}
            phase={ask.phase}
            onReset={() => setDecision(undefined)}
          />
          <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)] md:grid-cols-[15rem_1fr] xl:grid-cols-[15rem_1fr_17rem]">
            <div className="hidden min-h-0 border-r md:block">
              <StageSessions sessions={sessions} activeId={active.id} onSelect={setActiveId} />
            </div>
            <StageThread
              session={active}
              decision={decision}
              onDecide={decide}
              items={ask.threads[active.id] ?? []}
              phase={ask.phase}
              onSend={(text) => ask.send(active.id, text)}
              onStop={() => ask.stop(active.id)}
              onAskDecide={(itemId, approved) => ask.decide(active.id, itemId, approved)}
            />
            <div className="hidden min-h-0 flex-col gap-3 border-l px-5 py-4 xl:flex">
              <span className="locus-eyebrow">Decision log</span>
              <div className="ask-log min-h-0 overflow-y-auto [scrollbar-width:thin]">
                <DecisionLog entries={entries} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
