import { SkeletonBar, SkeletonLoadingLabel, skeletonRootProps } from "@locusgraph/components";

type WalletSkeletonProps = {
  grants?: number;
  label?: string;
};

export function WalletSkeleton({ grants = 1, label = "Prepaid credits" }: WalletSkeletonProps) {
  const count = Math.max(0, Math.floor(grants));
  return (
    <div data-slot="wallet-skeleton" {...skeletonRootProps} className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <span className="text-xs text-muted-foreground">{label}</span>
        <SkeletonBar aria-hidden="true" className="h-8 w-28" />
      </div>
      {count > 0 && (
        <ul
          className="flex flex-col divide-y divide-border border-t border-border"
          aria-hidden="true"
        >
          {Array.from({ length: count }, (_, index) => (
            <li
              // biome-ignore lint/suspicious/noArrayIndexKey: placeholder grants have no identity
              key={index}
              data-slot="wallet-grant-skeleton"
              className="flex justify-between gap-4 py-2.5"
            >
              <SkeletonBar className="h-4 w-24" />
              <SkeletonBar className="h-4 w-40" />
            </li>
          ))}
        </ul>
      )}
      <SkeletonLoadingLabel>Loading credits…</SkeletonLoadingLabel>
    </div>
  );
}
