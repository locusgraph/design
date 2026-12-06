import { replyTo } from "../../../patterns/workspace/home-chat/home-chat-data";
import { HomeChatPage } from "../../../patterns/workspace/home-chat-page";
import source from "../../../patterns/workspace/home-chat-page.tsx?raw";
import { defineDemo, toggle } from "../../../registry/define-demo";
import { PatternRules } from "../pages/pattern-rules";

const rules = [
  "Home opens calm: the date, a greeting, one line on what's waiting and the few things that need you.",
  "One composer, pinned at the bottom. Example questions type themselves in; Tab takes one.",
  "Asking turns the page into a thread; New chat brings the calm page back and keeps the question under Earlier.",
  "While the agent looks, a shimmer says what it's doing. The answer streams in word by word.",
  "Cards for people, rows for tasks and pages, and one action follow the text once it's written.",
  "Under reduced motion the examples hold still and answers appear at once.",
];

function Rules() {
  return <PatternRules rules={rules} />;
}

function Answered() {
  const question = "Who knows about grant proposals?";
  return (
    <div className="w-[48rem] max-w-full">
      <HomeChatPage
        initialTurns={[
          { id: "asked", from: "you", text: question },
          { id: "answer", from: "agent", reply: replyTo(question) },
        ]}
      />
    </div>
  );
}

export default defineDemo({
  title: "Home Chat Page",
  isNew: true,
  description:
    "A home screen that is also a chat, next to the agent Chat Page: a calm greeting with what needs you today, and one composer that turns the page into a conversation. Ask “What's on my plate today?” to see an answer stream in.",
  controls: { empty: toggle(false) },
  expectedPreviewHeight: 760,
  playground: ({ empty }) => (
    <div className="w-[48rem] max-w-full">
      <HomeChatPage
        key={String(empty)}
        today={empty ? [] : undefined}
        history={empty ? [] : undefined}
      />
    </div>
  ),
  code: () => source,
  props: [
    { name: "name", type: "string", defaultValue: '"Pema"' },
    { name: "agentName", type: "string", defaultValue: '"locus"' },
    { name: "now", type: "Date", defaultValue: "sampleNow" },
    { name: "locale", type: "string", defaultValue: '"en-GB"' },
    { name: "today", type: "HomeRow[]", defaultValue: "sampleToday" },
    { name: "history", type: "string[]", defaultValue: "sampleHistory" },
    { name: "examples", type: "string[]", defaultValue: "samplePrompts" },
    { name: "initialTurns", type: "HomeTurn[]", defaultValue: "[]" },
  ],
  examples: {
    Rules: { description: "The rules this pattern follows.", component: Rules },
    Answered: {
      description: "A finished answer: text, people to ask, and a follow-up question.",
      component: Answered,
    },
  },
});
