import type * as React from "react";
import { useRef, useState } from "react";

type Plan = "monthly" | "yearly";

const plans: { id: Plan; label: string; price: number }[] = [
  { id: "monthly", label: "Monthly", price: 24 },
  { id: "yearly", label: "Yearly", price: 19 },
];

function PlanPrice({ plan }: { plan: Plan }) {
  const price = plan === "yearly" ? 19 : 24;
  return (
    <span className="flex items-baseline gap-0.5 font-heading text-sm font-medium text-foreground">
      <span className="grid overflow-hidden">
        <span
          key={price}
          data-dir={plan === "yearly" ? "down" : "up"}
          className="icon-count tabular-nums"
        >
          ${price}
        </span>
      </span>
      <span className="text-xs font-normal text-faint">/mo</span>
    </span>
  );
}

export function PlanSwitch() {
  const [plan, setPlan] = useState<Plan>("monthly");
  const options = useRef<(HTMLButtonElement | null)[]>([]);
  const choose = (index: number) => {
    const next = plans[(index + plans.length) % plans.length];
    setPlan(next.id);
    options.current[plans.indexOf(next)]?.focus();
  };
  const moveWithArrows = (event: React.KeyboardEvent) => {
    const current = plans.findIndex((option) => option.id === plan);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") choose(current + 1);
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") choose(current - 1);
    else return;
    event.preventDefault();
  };
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <PlanPrice plan={plan} />
      <div
        role="radiogroup"
        aria-label="Billing"
        data-plan={plan}
        onKeyDown={moveWithArrows}
        className="plan-switch relative grid shrink-0 grid-cols-2 rounded-pill border border-border p-0.5"
      >
        <span
          aria-hidden
          className="plan-thumb absolute inset-y-0.5 left-0.5 rounded-pill bg-primary"
        />
        {plans.map((option, index) => (
          <button
            key={option.id}
            ref={(node) => {
              options.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={plan === option.id}
            tabIndex={plan === option.id ? 0 : -1}
            onClick={() => setPlan(option.id)}
            className="plan-option relative z-10 flex h-8 items-center justify-center gap-1.5 rounded-pill px-3.5 text-xs whitespace-nowrap font-medium locus-focus-ring"
          >
            {option.label}
            {option.id === "yearly" && <span className="plan-save tabular-nums">−20%</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
