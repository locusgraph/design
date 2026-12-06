"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
  Kbd,
} from "@locusgraph/components";
import { ArrowUp as SendIcon } from "@phosphor-icons/react/ssr";
import * as React from "react";
import { useTypewriter } from "./use-typewriter";

type HomeComposerProps = {
  examples: string[];
  welcome: boolean;
  busy: boolean;
  label: string;
  onAsk: (question: string) => void;
};

function Hints({ welcome }: { welcome: boolean }) {
  return (
    <p className="mt-2 hidden items-center justify-center gap-1 text-[0.6875rem] text-faint sm:flex">
      {welcome ? (
        <>
          <Kbd>tab</Kbd> to use the example ·
        </>
      ) : null}
      <Kbd>↵</Kbd> to send · <Kbd>⇧</Kbd>
      <Kbd>↵</Kbd> new line
    </p>
  );
}

function HomeComposer({ examples, welcome, busy, label, onAsk }: HomeComposerProps) {
  const [draft, setDraft] = React.useState("");
  const [focused, setFocused] = React.useState(false);
  const showGhost = welcome && !draft;
  const ghost = useTypewriter(examples, showGhost && !focused);
  const send = () => {
    const question = draft.trim();
    if (!question || busy) return;
    onAsk(question);
    setDraft("");
  };
  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Tab" && !event.shiftKey && showGhost) {
      event.preventDefault();
      setDraft(ghost.full);
      return;
    }
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send();
    }
  };

  return (
    <form
      className="mx-auto w-full max-w-160"
      onSubmit={(event) => {
        event.preventDefault();
        send();
      }}
    >
      <InputGroup className="relative bg-background">
        {showGhost ? (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-4 top-3.5 flex items-center truncate text-base text-faint sm:text-[0.95rem]"
          >
            {ghost.text}
            {ghost.typing ? (
              <span className="ml-px h-[1.15em] w-[1.5px] flex-none animate-pulse bg-interactive motion-reduce:animate-none" />
            ) : null}
            {focused ? <Kbd className="ml-2">tab</Kbd> : null}
          </span>
        ) : null}
        <InputGroupTextarea
          rows={1}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={welcome ? "" : "Ask a follow-up…"}
          aria-label={label}
          className="max-h-44 min-h-12.5 px-4 py-3.5 text-base leading-normal [field-sizing:content] sm:text-[0.95rem]"
        />
        <InputGroupAddon align="inline-end" className="self-end pb-2">
          <InputGroupButton
            type="submit"
            size="icon-sm"
            variant="default"
            aria-label="Send"
            disabled={!draft.trim() || busy}
          >
            <SendIcon weight="bold" aria-hidden />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <Hints welcome={welcome} />
    </form>
  );
}

export { HomeComposer, type HomeComposerProps };
