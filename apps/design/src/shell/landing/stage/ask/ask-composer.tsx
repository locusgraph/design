import { cn } from "@locusgraph/components";
import { Composer, type ComposerStatus } from "@locusgraph/loop";
import { ArrowUpRight as ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { useEffect, useRef, useState } from "react";
import { askGhostLines, askSuggestions } from "./ask-script";
import type { AskPhase } from "./use-ask-demo";
import { useTypewriter } from "./use-typewriter";

const statusOf: Record<AskPhase, ComposerStatus> = {
  ready: "ready",
  thinking: "submitting",
  streaming: "streaming",
};

type AskComposerProps = {
  phase: AskPhase;
  onSend: (text: string) => void;
  onStop: () => void;
};

function useAutoType(onDone: (text: string) => void) {
  const [value, setValue] = useState("");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const type = (text: string) => {
    clearTimeout(timer.current);
    let shown = 0;
    const step = () => {
      shown += 2;
      setValue(text.slice(0, shown));
      if (shown < text.length) timer.current = window.setTimeout(step, 22);
      else
        timer.current = window.setTimeout(() => {
          setValue("");
          onDone(text);
        }, 220);
    };
    step();
  };
  return { value, setValue, type };
}

export function AskComposer({ phase, onSend, onStop }: AskComposerProps) {
  const [focused, setFocused] = useState(false);
  const { value, setValue, type } = useAutoType(onSend);
  const busy = phase !== "ready";
  const ghost = useTypewriter(askGhostLines, !focused && value === "" && !busy);
  return (
    <div
      className="flex flex-col gap-2.5"
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <div
        role="group"
        aria-label="Try asking"
        className="ask-chips flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none]"
      >
        {askSuggestions.map((suggestion) => (
          <button
            key={suggestion.label}
            type="button"
            disabled={busy}
            title={suggestion.text}
            onClick={() => type(suggestion.text)}
            className="ask-chip flex shrink-0 items-center gap-1 rounded-pill bg-muted/70 py-1 pr-2 pl-2.5 text-xs text-muted-foreground locus-focus-ring disabled:opacity-40"
          >
            {suggestion.label}
            <ArrowUpRightIcon
              weight="bold"
              aria-hidden
              className="ask-chip-arrow size-3 text-faint"
            />
          </button>
        ))}
      </div>
      <Composer
        label="Message the billing agent"
        placeholder={ghost ? `${ghost}` : "Ask the agent…"}
        value={value}
        onValueChange={setValue}
        status={statusOf[phase]}
        onStop={onStop}
        className={cn("ask-composer focus-within:ring-foreground/35", busy && "is-busy")}
        onSubmit={(text) => {
          setValue("");
          onSend(text);
        }}
      />
    </div>
  );
}
