import { SkeletonBar, SkeletonLoadingLabel, skeletonRootProps } from "@locusgraph/components";

type TopUpSkeletonProps = {
  packs?: number;
  label?: string;
};

export function TopUpSkeleton({ packs = 3, label = "Buy credits" }: TopUpSkeletonProps) {
  const count = Math.max(1, Math.floor(packs));
  return (
    <div data-slot="top-up-skeleton" {...skeletonRootProps} className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">{label}</span>
        <SkeletonBar aria-hidden="true" className="h-4 w-full max-w-72" />
      </div>
      <div className="flex flex-wrap gap-2" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <SkeletonBar
            // biome-ignore lint/suspicious/noArrayIndexKey: placeholder packs have no identity
            key={index}
            data-slot="credit-pack-skeleton"
            className="h-control-sm w-20 rounded-pill"
          />
        ))}
      </div>
      <SkeletonLoadingLabel>Loading credit packs…</SkeletonLoadingLabel>
    </div>
  );
}
