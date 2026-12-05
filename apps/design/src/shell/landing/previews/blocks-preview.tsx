import { Usage, Wallet } from "@locusgraph/blocks";
import { Button, RuleGrid } from "@locusgraph/components";
import { useState } from "react";

const recallsAtStart = 6_400;
const recallsPerRun = 1_200;
const spendEvents = 10_450;

function quotasFor(recalls: number) {
  return [
    {
      key: "locusgraph.recalls",
      label: "Memory recalls",
      period: "month" as const,
      used: recalls,
      included: 10_000,
    },
    {
      key: "spendgraph.events",
      label: "Spend events",
      period: "month" as const,
      used: spendEvents,
      included: 10_000,
    },
  ];
}

function grantsFor(remainingMicroUsd: number) {
  return [{ label: "Free start", remainingMicroUsd, expiresAt: null }];
}

export function BlocksPreview() {
  const [recalls, setRecalls] = useState(recallsAtStart);
  const balance = Math.max(0, 1_000_000 - Math.max(0, recalls - 10_000) * 50);
  return (
    <div className="flex w-full flex-col gap-3 p-4 [&_[data-slot=rule-grid-cell]]:p-6 [&_[data-slot=rule-grid-cell]]:ring-0 [&_[data-slot=rule-grid]]:p-0">
      <Usage quotas={quotasFor(recalls)} />
      <RuleGrid columns={1}>
        <Wallet balanceMicroUsd={balance} grants={grantsFor(balance)} />
      </RuleGrid>
      <div className="flex items-center gap-2">
        <Button
          size="xs"
          variant="outline"
          className="rounded-pill bg-background/70"
          onClick={() => setRecalls((used) => used + recallsPerRun)}
        >
          Run the agent
        </Button>
        <Button
          size="xs"
          variant="ghost"
          className="rounded-pill"
          disabled={recalls === recallsAtStart}
          onClick={() => setRecalls(recallsAtStart)}
        >
          Reset
        </Button>
        <span className="ml-auto font-mono text-[0.6875rem] text-faint tabular-nums">
          +{recallsPerRun.toLocaleString("en-US")} recalls a run
        </span>
      </div>
    </div>
  );
}
