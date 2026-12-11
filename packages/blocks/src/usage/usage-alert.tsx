import { Button } from "@locusgraph/components";
import {
  type BalanceLevel,
  balanceLevel,
  formatCount,
  formatMicroUsd,
  quotaStatus,
} from "@locusgraph/utils";
import { StatusDot } from "../section/status-dot";
import { type LinkComponent, periodLabel, type QuotaData } from "../types";

type UsageAlertProps = {
  balanceMicroUsd: number | null;
  quotas: QuotaData[];
  paidPlan: boolean;
  buyCreditsHref: string;
  upgradeHref: string;
  lowAtMicroUsd?: number;
  linkComponent?: LinkComponent | "a";
};

function attentionTitle(level: BalanceLevel, overCount: number) {
  if (level === "empty") return "Out of credits";
  if (overCount === 0) return "Credits are running low";
  return level === "low"
    ? "Usage is over your plan and credits are low"
    : "Usage is over your plan";
}

function overLine(quota: QuotaData) {
  return (
    <span key={quota.key}>
      <span className={quota.label ? undefined : "font-mono text-xs"}>
        {quota.label ?? quota.key}
      </span>
      : {formatCount(quota.used)} of {formatCount(quota.included)} {periodLabel(quota.period)}.{" "}
    </span>
  );
}

function balanceLine(level: BalanceLevel, balanceMicroUsd: number | null) {
  if (balanceMicroUsd === null || level === "fine") return null;
  return level === "empty"
    ? "Paid usage is paused until you add credits."
    : `${formatMicroUsd(balanceMicroUsd)} of credits left.`;
}

export function UsageAlert({
  balanceMicroUsd,
  quotas,
  paidPlan,
  buyCreditsHref,
  upgradeHref,
  lowAtMicroUsd,
  linkComponent: Link = "a",
}: UsageAlertProps) {
  const level = balanceMicroUsd === null ? "fine" : balanceLevel(balanceMicroUsd, lowAtMicroUsd);
  const over = quotas.filter((quota) => quotaStatus(quota) === "over");
  const creditsMatter = paidPlan || over.length > 0;
  if (over.length === 0 && (level === "fine" || !creditsMatter)) return null;
  const upgradeFirst = !paidPlan && over.length > 0;
  return (
    <div
      role="status"
      data-slot="usage-alert"
      data-level={level}
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y border-border py-3"
    >
      <div className="flex min-w-0 flex-1 basis-72 items-baseline gap-2.5 text-sm">
        <StatusDot
          tone={level === "empty" ? "destructive" : "warn"}
          className="translate-y-[-1px]"
        />
        <p className="min-w-0">
          <span className="font-medium">{attentionTitle(level, over.length)}</span>
          <span className="text-muted-foreground">
            {" "}
            {over.map(overLine)}
            {balanceLine(level, balanceMicroUsd)}
          </span>
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {!paidPlan && (
          <Button asChild size="sm" variant={upgradeFirst ? "default" : "ghost"}>
            <Link href={upgradeHref}>Upgrade to Pro</Link>
          </Button>
        )}
        <Button asChild size="sm" variant={upgradeFirst ? "ghost" : "default"}>
          <Link href={buyCreditsHref}>Buy credits</Link>
        </Button>
      </div>
    </div>
  );
}
