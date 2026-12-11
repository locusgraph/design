import { SkeletonBar, SkeletonLoadingLabel, skeletonRootProps } from "@locusgraph/components";
import { BlockSection } from "../section/block-section";

type UsageSkeletonProps = {
  quotas?: number;
  label?: string;
};

function QuotaSkeleton() {
  return (
    <div data-slot="quota-skeleton" aria-hidden="true" className="flex flex-col gap-2 py-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <SkeletonBar className="h-4 w-28" />
        <SkeletonBar className="h-4 w-36" />
      </div>
      <SkeletonBar className="h-1 w-full rounded-pill" />
    </div>
  );
}

export function UsageSkeleton({ quotas = 2, label = "Usage" }: UsageSkeletonProps) {
  const count = Math.max(1, Math.floor(quotas));
  return (
    <BlockSection data-slot="usage-skeleton" heading={label} {...skeletonRootProps}>
      <div className="flex flex-col divide-y divide-border">
        {Array.from({ length: count }, (_, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: placeholder meters have no identity
          <QuotaSkeleton key={index} />
        ))}
      </div>
      <SkeletonLoadingLabel>Loading usage…</SkeletonLoadingLabel>
    </BlockSection>
  );
}
