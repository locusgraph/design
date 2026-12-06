import { FocusTimer } from "@locusgraph/components";
import type * as React from "react";
import { HoldButton } from "./hold-button";
import { IconActions } from "./icon-actions";
import { PlanSwitch } from "./plan-switch";

function ActionRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex w-full flex-col items-start gap-2.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <span className="w-14 shrink-0 font-mono text-[0.6875rem] text-faint">{label}</span>
      <div className="flex w-full min-w-0 justify-start sm:flex-1 sm:justify-end">{children}</div>
    </div>
  );
}

export function ActionsPreview() {
  return (
    <div className="action-exhibit flex w-full max-w-md flex-col divide-y divide-border/70">
      <ActionRow label="Billing">
        <PlanSwitch />
      </ActionRow>
      <ActionRow label="Focus">
        <FocusTimer duration={25} label="Start focus" />
      </ActionRow>
      <ActionRow label="Approve">
        <HoldButton />
      </ActionRow>
      <ActionRow label="Social">
        <IconActions />
      </ActionRow>
    </div>
  );
}
