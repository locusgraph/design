"use client";

import type { Icon } from "@phosphor-icons/react";
import { SealCheck as VerifiedIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { Button } from "../../../action/button";
import { useIsClient } from "../../../client/use-is-client";
import { cn } from "../../../cn";

function WikiPageProperties({ className, ...props }: React.ComponentProps<"dl">) {
  return (
    <dl
      data-slot="wiki-page-properties"
      className={cn(
        "mt-4 grid grid-cols-[minmax(7rem,auto)_1fr] gap-x-4 gap-y-1.5 border-b pb-4 text-[0.9em]",
        className
      )}
      {...props}
    />
  );
}

type WikiPagePropertyProps = Omit<React.ComponentProps<"div">, "children"> & {
  label: string;
  icon?: Icon;
  children: React.ReactNode;
};

function WikiPageProperty({
  label,
  icon: LabelIcon,
  className,
  children,
  ...props
}: WikiPagePropertyProps) {
  return (
    <div data-slot="wiki-page-property" className={cn("contents", className)} {...props}>
      <dt className="flex min-h-7 items-center gap-1.5 text-muted-foreground [&_svg]:size-3.5">
        {LabelIcon ? <LabelIcon weight="bold" aria-hidden /> : null}
        {label}
      </dt>
      <dd className="flex min-h-7 min-w-0 flex-wrap items-center gap-2">{children}</dd>
    </div>
  );
}

type WikiPageVerifiedProps = {
  date: Date;
  label?: string;
  staleAfterDays?: number;
  now?: Date;
  onVerify?: () => void;
};

const dayMs = 86_400_000;

function verifiedDate(date: Date, onClient: boolean) {
  return date.toLocaleDateString(onClient ? undefined : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: onClient ? undefined : "UTC",
  });
}

function WikiPageVerified({
  date,
  label,
  staleAfterDays = 60,
  now: nowProp,
  onVerify,
}: WikiPageVerifiedProps) {
  const onClient = useIsClient();
  const now = nowProp ?? (onClient ? new Date() : date);
  const age = Math.floor((now.getTime() - date.getTime()) / dayMs);
  const stale = age > staleAfterDays;
  return (
    <>
      <VerifiedIcon
        weight="fill"
        aria-hidden
        className={cn("size-4", stale ? "text-warn" : "text-good")}
      />
      <time dateTime={date.toISOString()}>{label ?? verifiedDate(date, onClient)}</time>
      {stale ? <span className="text-xs text-warn">due for a check</span> : null}
      {onVerify && age > 0 ? (
        <Button variant="link" size="xs" className="h-auto p-0 text-xs" onClick={onVerify}>
          Mark verified
        </Button>
      ) : null}
    </>
  );
}

export { WikiPageProperties, WikiPageProperty, WikiPageVerified };
