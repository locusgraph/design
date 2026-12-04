import { FocusTimer } from "@locusgraph/components";
import { useState } from "react";

export function ShortSprint() {
  const [sessions, setSessions] = useState<number[]>([]);
  return (
    <div className="flex flex-col items-center gap-3">
      <FocusTimer
        duration={20}
        label="Start sprint"
        onEnd={(spent) => setSessions((list) => [spent, ...list])}
      />
      <p className="text-sm text-muted-foreground tabular-nums">
        {sessions.length === 0
          ? "No sessions yet"
          : `${sessions.length} done, last ${Math.round(sessions[0] ?? 0)}s`}
      </p>
    </div>
  );
}

export function Lengths() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <FocusTimer duration={5 * 60} label="Break" />
      <FocusTimer duration={50 * 60} label="Deep work" />
    </div>
  );
}
