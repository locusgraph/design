import { cn } from "@locusgraph/components";
import type * as React from "react";

type BlockSectionProps = React.ComponentProps<"section"> & {
  heading: React.ReactNode;
  aside?: React.ReactNode;
};

export function BlockSection({ heading, aside, className, children, ...props }: BlockSectionProps) {
  return (
    <section className={cn("flex min-w-0 scroll-mt-20 flex-col gap-3", className)} {...props}>
      <div className="flex min-h-6 items-baseline justify-between gap-4">
        <h2 className="text-sm font-semibold">{heading}</h2>
        {aside && <div className="text-xs text-muted-foreground">{aside}</div>}
      </div>
      <div className="min-w-0 border-t border-border">{children}</div>
    </section>
  );
}
