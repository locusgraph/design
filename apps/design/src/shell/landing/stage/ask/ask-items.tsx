import { type AgentMessage, Approval, Pulse, type ToolPart, Turn } from "@locusgraph/loop";
import type { AskItem } from "./use-ask-demo";

function messageOf(item: Extract<AskItem, { kind: "user" | "agent" }>): AgentMessage {
  const state = item.kind === "agent" && item.streaming ? "streaming" : "done";
  return {
    id: item.id,
    role: item.kind === "user" ? "user" : "assistant",
    parts: [{ type: "text", text: item.text, state }],
  };
}

function partOf(item: Extract<AskItem, { kind: "approval" }>): ToolPart {
  return {
    type: `tool-${item.approval.tool}`,
    toolCallId: item.id,
    state: item.decision ? "approval-responded" : "approval-requested",
    input: item.approval.input,
  };
}

type AskItemsProps = {
  items: AskItem[];
  onDecide: (itemId: string, approved: boolean) => void;
};

function AskItemView({ item, onDecide }: { item: AskItem; onDecide: AskItemsProps["onDecide"] }) {
  switch (item.kind) {
    case "thinking":
      return (
        <div className="ask-thinking flex items-center">
          <Pulse variant="locus" label={item.label} />
        </div>
      );
    case "approval":
      return (
        <Approval
          part={partOf(item)}
          risk={item.approval.risk}
          actionLabel={item.approval.actionLabel}
          decision={item.decision}
          autoFocus={false}
          onApprove={() => onDecide(item.id, true)}
          onDeny={() => onDecide(item.id, false)}
        />
      );
    default:
      return <Turn message={messageOf(item)} />;
  }
}

export function AskItems({ items, onDecide }: AskItemsProps) {
  return (
    <>
      {items.map((item) => (
        <div key={item.id} data-ask-kind={item.kind} className="ask-enter">
          <AskItemView item={item} onDecide={onDecide} />
        </div>
      ))}
    </>
  );
}
