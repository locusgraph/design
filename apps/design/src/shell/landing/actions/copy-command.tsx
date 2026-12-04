import { CopyButton } from "../../feedback/copy-button";

export function CopyCommand({ command, prompt = true }: { command: string; prompt?: boolean }) {
  return (
    <div className="flex h-control min-w-0 items-center gap-2 bg-muted/40 pr-2 pl-4 font-mono text-code">
      {prompt && (
        <span aria-hidden className="text-muted-foreground">
          $
        </span>
      )}
      <span className="min-w-0 overflow-x-auto whitespace-nowrap">{command}</span>
      <CopyButton text={command} aria-label="Copy command" className="ml-auto" />
    </div>
  );
}
