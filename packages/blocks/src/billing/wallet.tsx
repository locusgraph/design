import { balanceLevel, formatDate, formatMicroUsd } from "@locusgraph/utils";
import { StatusDot } from "../section/status-dot";
import type { WalletGrant } from "../types";

type WalletProps = {
  balanceMicroUsd: number;
  debtMicroUsd?: number;
  grants: WalletGrant[];
  label?: string;
  showLevel?: boolean;
};

const levelHint = {
  low: { word: "Low", text: "Add credits before usage stops.", tone: "warn" },
  empty: {
    word: "Empty",
    text: "Paid usage is paused until you add credits.",
    tone: "destructive",
  },
} as const;

function GrantList({ grants }: { grants: WalletGrant[] }) {
  return (
    <ul className="flex flex-col divide-y divide-border border-t border-border">
      {grants.map((grant) => (
        <li key={`${grant.label}:${grant.expiresAt}`} className="flex justify-between gap-4 py-2.5">
          <span className="min-w-0 truncate">{grant.label}</span>
          <span className="flex shrink-0 items-baseline gap-2 tabular-nums">
            <span>{formatMicroUsd(grant.remainingMicroUsd)}</span>
            <span className="text-muted-foreground">
              {grant.expiresAt ? `expires ${formatDate(grant.expiresAt)}` : "never expires"}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Wallet({
  balanceMicroUsd,
  debtMicroUsd = 0,
  grants,
  label = "Prepaid credits",
  showLevel = true,
}: WalletProps) {
  const level = balanceLevel(balanceMicroUsd);
  const hint = level === "fine" || !showLevel ? null : levelHint[level];
  return (
    <div data-slot="wallet" data-level={level} className="flex min-w-0 flex-col gap-4 text-sm">
      <div className="flex flex-col gap-1.5">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-2xl font-semibold tracking-[-0.02em] tabular-nums">
          {formatMicroUsd(balanceMicroUsd)}
        </span>
        {hint && (
          <span className="flex items-center gap-2 text-xs text-muted-foreground">
            <StatusDot tone={hint.tone} />
            <span className="text-foreground">{hint.word}.</span> {hint.text}
          </span>
        )}
      </div>
      {grants.length > 0 && <GrantList grants={grants} />}
      {debtMicroUsd > 0 && (
        <p className="text-destructive">
          {formatMicroUsd(debtMicroUsd)} owed. It comes out of the next credits you add.
        </p>
      )}
    </div>
  );
}
