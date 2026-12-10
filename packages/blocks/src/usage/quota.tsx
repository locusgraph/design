"use client";

import { Progress } from "@locusgraph/components";
import { formatCount, quotaPercent, quotaStatus } from "@locusgraph/utils";
import { periodLabel, type QuotaData } from "../types";

const statusTone = { ok: "default", near: "warn", over: "destructive" } as const;

function quotaValueText(quota: QuotaData) {
  const usage = `${formatCount(quota.used)} of ${formatCount(quota.included)} ${periodLabel(quota.period)}`;
  const overBy = quota.used - quota.included;
  return overBy > 0 ? `${usage}, ${formatCount(overBy)} over` : usage;
}

function QuotaStatusNote({ quota }: { quota: QuotaData }) {
  const status = quotaStatus(quota);
  if (status === "over") {
    return (
      <span className="font-medium whitespace-nowrap text-destructive">
        {formatCount(quota.used - quota.included)} over
      </span>
    );
  }
  if (status === "near") {
    return <span className="font-medium text-warn">{quotaPercent(quota)}%</span>;
  }
  return null;
}

export function Quota({ quota }: { quota: QuotaData }) {
  const name = quota.label ?? quota.key;
  return (
    <div data-slot="quota" data-status={quotaStatus(quota)} className="flex flex-col gap-2 py-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
        <span className={quota.label ? "min-w-0 truncate" : "min-w-0 truncate font-mono text-xs"}>
          {name}
        </span>
        <span className="flex flex-wrap items-baseline gap-x-2 tabular-nums">
          <span>
            {formatCount(quota.used)}{" "}
            <span className="text-muted-foreground">
              of {formatCount(quota.included)} {periodLabel(quota.period)}
            </span>
          </span>
          <QuotaStatusNote quota={quota} />
        </span>
      </div>
      <Progress
        value={quotaPercent(quota)}
        aria-label={name}
        getValueLabel={() => quotaValueText(quota)}
        tone={statusTone[quotaStatus(quota)]}
        className="h-1"
      />
    </div>
  );
}
