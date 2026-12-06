import { cn } from "@locusgraph/components";
import { type SessionTone, type StageSession, stageSessions } from "./session-data";

const dotTones: Record<SessionTone, string> = {
  warn: "bg-warn-fill",
  working: "bg-foreground motion-safe:animate-pulse",
  good: "bg-good-fill",
  idle: "bg-faint/50",
};

const statusTones: Record<SessionTone, string> = {
  warn: "text-warn",
  working: "text-muted-foreground",
  good: "text-faint",
  idle: "text-faint",
};

type SessionRowProps = { session: StageSession; active: boolean; onSelect: () => void };

function SessionRow({ session, active, onSelect }: SessionRowProps) {
  return (
    <li>
      <button
        type="button"
        aria-current={active ? "true" : undefined}
        onClick={onSelect}
        className={cn(
          "flex w-full items-start gap-2.5 px-3 py-2.5 text-left transition-[background-color,scale] duration-150 ease-locus-out locus-focus-ring-inset active:scale-[0.985] motion-reduce:active:scale-100",
          active ? "bg-muted" : "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-muted/50"
        )}
      >
        <span
          aria-hidden
          className={cn("mt-1.5 size-1.5 shrink-0 rounded-pill", dotTones[session.tone])}
        />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate text-sm text-foreground">{session.title}</span>
          <span className={cn("text-xs", statusTones[session.tone])}>{session.status}</span>
        </span>
        <span className="font-mono text-2xs text-faint tabular-nums">{session.age}</span>
      </button>
    </li>
  );
}

type StageSessionsProps = {
  sessions: StageSession[];
  activeId: string;
  onSelect: (id: string) => void;
};

export function StageSessions({ sessions, activeId, onSelect }: StageSessionsProps) {
  return (
    <div className="flex h-full flex-col gap-3 py-3">
      <span className="locus-eyebrow px-3">Sessions</span>
      <ul aria-label="Agent sessions" className="flex flex-col">
        {sessions.map((session) => (
          <SessionRow
            key={session.id}
            session={session}
            active={session.id === activeId}
            onSelect={() => onSelect(session.id)}
          />
        ))}
      </ul>
    </div>
  );
}

export function sessionsAfter(resolved: boolean): StageSession[] {
  return stageSessions.map((session) =>
    resolved && session.id === "invoice"
      ? { ...session, status: "Done", tone: "good" as const }
      : session
  );
}
