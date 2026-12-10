import { formatCents } from "@locusgraph/utils";
import type { PlanOffer } from "../types";

const intervalLabel = { month: "/month", year: "/year" } as const;

export function PlanPrice({ plan }: { plan: PlanOffer }) {
  if (plan.amountCents === undefined) {
    return <span className="text-sm text-muted-foreground tabular-nums">{plan.price}</span>;
  }
  return (
    <span className="flex items-baseline gap-1 text-sm tabular-nums">
      <span>{formatCents(plan.amountCents)}</span>
      {plan.interval && (
        <span className="text-muted-foreground">{intervalLabel[plan.interval]}</span>
      )}
    </span>
  );
}
