import { SkeletonBar, SkeletonLoadingLabel, skeletonRootProps } from "@locusgraph/components";

type PlansSkeletonProps = {
  plans?: number;
  points?: number;
  currentIndex?: number;
};

export function PlansSkeleton({ plans = 2, points = 2, currentIndex = 0 }: PlansSkeletonProps) {
  const planCount = Math.max(1, Math.floor(plans));
  const pointCount = Math.max(0, Math.floor(points));
  return (
    <div data-slot="plans-skeleton" {...skeletonRootProps}>
      <ul
        aria-hidden="true"
        className="flex flex-col divide-y divide-border border-y border-border"
      >
        {Array.from({ length: planCount }, (_, plan) => (
          <li
            // biome-ignore lint/suspicious/noArrayIndexKey: placeholder plans have no identity
            key={plan}
            data-slot="plan-skeleton"
            className="grid gap-x-6 gap-y-3 py-5 sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:items-start"
          >
            <div className="flex flex-col gap-1.5">
              <SkeletonBar className="h-4 w-16" />
              <SkeletonBar className="h-4 w-20" />
            </div>
            <div className="flex flex-col gap-1.5">
              {Array.from({ length: pointCount }, (_, point) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: placeholder points have no identity
                <SkeletonBar key={point} className="h-4 w-40" />
              ))}
            </div>
            {plan === currentIndex ? (
              <SkeletonBar className="h-4 w-16" />
            ) : (
              <SkeletonBar className="h-control-sm w-24 rounded-pill" />
            )}
          </li>
        ))}
      </ul>
      <SkeletonLoadingLabel>Loading plans…</SkeletonLoadingLabel>
    </div>
  );
}
