import { type AgentStep, Approval, type ApprovalDecision, Steps, Turn } from "@locusgraph/loop";
import { useEffect, useRef } from "react";
import { AskComposer } from "./ask/ask-composer";
import { AskItems } from "./ask/ask-items";
import type { AskItem, AskPhase } from "./ask/use-ask-demo";
import type { StageSession } from "./sessions/session-data";
import { SessionThread } from "./sessions/session-thread";
import { askMessage, invoicePart, replyMessage, stageSteps } from "./stage-data";

type InvoiceThreadProps = {
  decision: ApprovalDecision | undefined;
  onDecide: (approved: boolean) => void;
};

type StageThreadProps = InvoiceThreadProps & {
  session: StageSession;
  items: AskItem[];
  phase: AskPhase;
  onSend: (text: string) => void;
  onStop: () => void;
  onAskDecide: (itemId: string, approved: boolean) => void;
};

function stepsAfter(decision: ApprovalDecision | undefined) {
  if (!decision) return stageSteps;
  return stageSteps.map(
    (step): AgentStep =>
      step.id === "send" ? { ...step, status: decision.approved ? "done" : "skipped" } : step
  );
}

function InvoiceThread({ decision, onDecide }: InvoiceThreadProps) {
  return (
    <>
      <Turn message={askMessage} />
      <Turn message={replyMessage} />
      <Steps steps={stepsAfter(decision)} title="Plan" />
      <Approval
        part={decision ? { ...invoicePart, state: "approval-responded" } : invoicePart}
        risk="write"
        actionLabel="Send INV-2041"
        decision={decision}
        autoFocus={false}
        onApprove={() => onDecide(true)}
        onDeny={() => onDecide(false)}
      />
    </>
  );
}

function useStickToBottom(size: number) {
  const scroller = useRef<HTMLDivElement>(null);
  const pinned = useRef(false);
  useEffect(() => {
    const element = scroller.current;
    if (!element) return;
    const follow = () => {
      if (pinned.current) element.scrollTop = element.scrollHeight;
    };
    const track = () => {
      pinned.current = element.scrollHeight - element.scrollTop - element.clientHeight < 96;
    };
    const changes = new MutationObserver(follow);
    changes.observe(element, { childList: true, subtree: true, characterData: true });
    element.addEventListener("scroll", track, { passive: true });
    return () => {
      changes.disconnect();
      element.removeEventListener("scroll", track);
    };
  }, []);
  useEffect(() => {
    const element = scroller.current;
    if (!element || size === 0) return;
    pinned.current = true;
    element.scrollTop = element.scrollHeight;
  }, [size]);
  return scroller;
}

export function StageThread(props: StageThreadProps) {
  const { session, decision, onDecide, items, phase, onSend, onStop, onAskDecide } = props;
  const scroller = useStickToBottom(items.length);
  return (
    <div className="flex h-full min-w-0 flex-col">
      <div
        ref={scroller}
        className="ask-scroller flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6 py-5 [scrollbar-width:thin]"
      >
        {session.id === "invoice" ? (
          <InvoiceThread decision={decision} onDecide={onDecide} />
        ) : (
          <SessionThread session={session} />
        )}
        <AskItems items={items} onDecide={onAskDecide} />
      </div>
      <div className="ask-dock px-4 pt-3 pb-4">
        <AskComposer phase={phase} onSend={onSend} onStop={onStop} />
      </div>
    </div>
  );
}
