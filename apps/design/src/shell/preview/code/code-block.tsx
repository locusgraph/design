import { Button, cn } from "@locusgraph/components";
import { useState } from "react";
import { CopyButton } from "../../feedback/copy-button";
import { type CodeLanguage, useHighlightedHtml } from "./highlighter";

export type { CodeLanguage } from "./highlighter";

const collapsedLineCount = 20;
const collapsedHeight =
  "max-h-[calc(20lh+2rem)] overflow-y-hidden [mask-image:linear-gradient(to_bottom,black_75%,transparent)]";

function UnhighlightedCode({ code }: { code: string }) {
  return (
    <pre className="shiki">
      <code>{code}</code>
    </pre>
  );
}

type ExpandToggleProps = { expanded: boolean; lineCount: number; onToggle: () => void };

function ExpandToggle({ expanded, lineCount, onToggle }: ExpandToggleProps) {
  return (
    <div className="flex justify-center border-t py-2">
      <Button variant="ghost" size="xs" aria-expanded={expanded} onClick={onToggle}>
        {expanded ? "Show less" : `Show all ${lineCount} lines`}
      </Button>
    </div>
  );
}

type CodeBlockProps = {
  code: string;
  className?: string;
  showCopy?: boolean;
  language?: CodeLanguage;
  collapsible?: boolean;
};

export function CodeBlock({
  code,
  className,
  showCopy = true,
  language = "tsx",
  collapsible = true,
}: CodeBlockProps) {
  const html = useHighlightedHtml(code, language);
  const [expanded, setExpanded] = useState(false);
  const lineCount = code.split("\n").length;
  const canCollapse = collapsible && lineCount > collapsedLineCount;
  const codeClass = cn(
    "min-w-0 flex-1 overflow-x-auto p-4 pr-2 font-mono text-sm [&_pre]:outline-none has-[pre:focus-visible]:outline-2 has-[pre:focus-visible]:-outline-offset-2 has-[pre:focus-visible]:outline-ring/70",
    canCollapse && !expanded && collapsedHeight
  );
  return (
    <div className={className}>
      <div className="flex items-start">
        {html ? (
          <div className={codeClass} dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <div className={codeClass}>
            <UnhighlightedCode code={code} />
          </div>
        )}
        {showCopy && (
          <CopyButton text={code} aria-label="Copy code" className="m-2 shrink-0 hover:bg-accent" />
        )}
      </div>
      {canCollapse && (
        <ExpandToggle
          expanded={expanded}
          lineCount={lineCount}
          onToggle={() => setExpanded((current) => !current)}
        />
      )}
    </div>
  );
}
