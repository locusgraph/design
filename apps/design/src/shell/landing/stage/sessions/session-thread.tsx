import { type AgentMessage, Steps, Turn } from "@locusgraph/loop";
import type { StageSession } from "./session-data";

function messagesOf(session: StageSession): AgentMessage[] {
  const ask: AgentMessage = {
    id: `${session.id}-ask`,
    role: "user",
    parts: [{ type: "text", text: session.ask }],
  };
  if (!session.reply) return [ask];
  return [
    ask,
    {
      id: `${session.id}-reply`,
      role: "assistant",
      parts: [{ type: "text", text: session.reply }],
    },
  ];
}

export function SessionThread({ session }: { session: StageSession }) {
  return (
    <>
      {messagesOf(session).map((message) => (
        <Turn key={message.id} message={message} />
      ))}
      {session.steps && <Steps steps={session.steps} title="Plan" />}
    </>
  );
}
