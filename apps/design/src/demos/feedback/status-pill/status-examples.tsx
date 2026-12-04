import { Button, StatusPill, type StatusPillStatus } from "@locusgraph/components";
import { GitBranch as BranchIcon, ArrowClockwise as RetryIcon } from "@phosphor-icons/react/ssr";
import { useEffect, useState } from "react";

const syncLabels: Record<StatusPillStatus, string> = {
  idle: "Up to date",
  working: "Syncing 2 files",
  done: "Synced",
  error: "Sync failed",
};

export function useSyncCycle(failEvery = 0) {
  const [status, setStatus] = useState<StatusPillStatus>("idle");
  const [runs, setRuns] = useState(0);
  useEffect(() => {
    if (status === "working") {
      const willFail = failEvery > 0 && runs % failEvery === 0;
      const timer = setTimeout(() => setStatus(willFail ? "error" : "done"), 1600);
      return () => clearTimeout(timer);
    }
    if (status === "done") {
      const timer = setTimeout(() => setStatus("idle"), 2000);
      return () => clearTimeout(timer);
    }
  }, [status, runs, failEvery]);
  const start = () => {
    setRuns((count) => count + 1);
    setStatus("working");
  };
  return { status, start };
}

export function SyncExample() {
  const { status, start } = useSyncCycle(2);
  return (
    <StatusPill
      status={status}
      label={syncLabels[status]}
      onClick={status === "idle" ? start : undefined}
      action={
        status === "error" ? (
          <Button size="icon" aria-label="Retry sync" onClick={start}>
            <RetryIcon weight="bold" aria-hidden data-icon-motion="turn" />
          </Button>
        ) : null
      }
    />
  );
}

function Labelled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2">
      {children}
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export function StatesExample() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-x-8 gap-y-6">
      {(Object.keys(syncLabels) as StatusPillStatus[]).map((status) => (
        <Labelled key={status} label={status}>
          <StatusPill status={status} label={syncLabels[status]} />
        </Labelled>
      ))}
      <Labelled label="disabled">
        <StatusPill status="idle" label="Offline" disabled />
      </Labelled>
    </div>
  );
}

export function SizesExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <StatusPill size="sm" status="done" label="Deployed" />
      <StatusPill status="done" label="Deployed" />
    </div>
  );
}

export function CustomIconExample() {
  const { status, start } = useSyncCycle();
  const labels = {
    idle: "main is current",
    working: "Pulling main",
    done: "Pulled",
    error: "Pull failed",
  };
  return (
    <StatusPill
      status={status}
      label={labels[status]}
      icon={<BranchIcon weight="bold" />}
      onClick={status === "idle" ? start : undefined}
    />
  );
}
