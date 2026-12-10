import type * as React from "react";
import { BlockActionOutcome, BlockActions } from "../actions/block-actions";
import { StatusDot } from "../section/status-dot";
import type { BlockAction, PendingBlockAction, PlanOffer, SettledBlockAction } from "../types";
import { PlanPrice } from "./plan-price";

type PlansProps = {
  plans: PlanOffer[];
  actionFor?: (plan: PlanOffer) => React.ReactNode;
  actions?: BlockAction[];
  onAction?: (actionId: string, plan: PlanOffer) => void;
  pending?: PendingBlockAction;
  settled?: SettledBlockAction;
};

function planAction(
  { actionFor, actions, onAction, pending, settled }: Omit<PlansProps, "plans">,
  plan: PlanOffer
) {
  if (plan.current) return null;
  if (actionFor) return actionFor(plan);
  if (settled?.target === plan.name) return <BlockActionOutcome label={settled.label} />;
  if (!actions?.length) return null;
  return (
    <BlockActions
      actions={actions}
      defaultVariant="default"
      locked={Boolean(pending || settled)}
      pendingActionId={pending?.target === plan.name ? pending.actionId : undefined}
      onAction={onAction && ((actionId) => onAction(actionId, plan))}
    />
  );
}

function CurrentMark() {
  return (
    <span className="flex min-h-control-sm items-center gap-2 text-sm text-muted-foreground">
      <StatusDot tone="good" />
      Current
    </span>
  );
}

export function Plans({ plans, actionFor, actions, onAction, pending, settled }: PlansProps) {
  return (
    <ul data-slot="plans" className="flex flex-col divide-y divide-border border-y border-border">
      {plans.map((plan) => (
        <li
          key={plan.name}
          data-current={plan.current || undefined}
          className="grid gap-x-6 gap-y-3 py-5 sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:items-start"
        >
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold">{plan.name}</span>
            <PlanPrice plan={plan} />
          </div>
          <ul className="flex flex-col gap-1 text-sm text-muted-foreground sm:pt-0.5">
            {plan.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="sm:justify-self-end">
            {plan.current ? (
              <CurrentMark />
            ) : (
              planAction({ actionFor, actions, onAction, pending, settled }, plan)
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
