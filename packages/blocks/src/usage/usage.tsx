import type * as React from "react";
import { BlockSection } from "../section/block-section";
import type { QuotaData } from "../types";
import { Quota } from "./quota";

type UsageProps = {
  quotas: QuotaData[];
  label?: string;
  aside?: React.ReactNode;
  emptyText?: string;
};

export function Usage({
  quotas,
  label = "Usage",
  aside,
  emptyText = "No plan includes metered usage yet.",
}: UsageProps) {
  return (
    <BlockSection data-slot="usage" heading={label} aside={aside}>
      {quotas.length > 0 ? (
        <div className="flex flex-col divide-y divide-border">
          {quotas.map((quota) => (
            <Quota key={quota.key} quota={quota} />
          ))}
        </div>
      ) : (
        <p className="py-3 text-sm text-muted-foreground">{emptyText}</p>
      )}
    </BlockSection>
  );
}
