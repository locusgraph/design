import { Button, Spinner } from "@locusgraph/components";
import { centsToMicroUsd, formatCents, formatMicroUsd } from "@locusgraph/utils";
import { BlockActionOutcome } from "../actions/block-actions";
import type { CreditPack, SettledBlockAction } from "../types";

type TopUpProps = {
  packs: CreditPack[];
  onBuy: (packId: string) => void;
  pending?: boolean;
  pendingPackId?: string;
  highlightedPackId?: string;
  settled?: SettledBlockAction;
  label?: string;
  description?: string;
};

function hasBonus(pack: CreditPack) {
  return centsToMicroUsd(pack.priceCents) !== pack.amountMicroUsd;
}

export function TopUp({
  packs,
  onBuy,
  pending = false,
  pendingPackId,
  highlightedPackId,
  settled,
  label = "Buy credits",
  description = "Pay once with Stripe. Credits never expire and never renew on their own.",
}: TopUpProps) {
  const busy = pending || pendingPackId !== undefined;
  return (
    <div data-slot="top-up" className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">{label}</span>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {settled ? (
        <BlockActionOutcome label={settled.label} />
      ) : (
        <div className="flex flex-wrap gap-2">
          {packs.map((pack) => (
            <Button
              key={pack.id}
              size="sm"
              variant={pack.id === highlightedPackId ? "default" : "outline"}
              disabled={busy}
              aria-busy={pack.id === pendingPackId || undefined}
              onClick={() => onBuy(pack.id)}
            >
              {pack.id === pendingPackId && <Spinner aria-hidden="true" role={undefined} />}
              <span className="tabular-nums">{formatMicroUsd(pack.amountMicroUsd)}</span>
              {hasBonus(pack) && (
                <span
                  className={
                    pack.id === highlightedPackId
                      ? "tabular-nums opacity-75"
                      : "font-medium text-good tabular-nums"
                  }
                >
                  <span className="sr-only">, </span>
                  for {formatCents(pack.priceCents)}
                </span>
              )}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
