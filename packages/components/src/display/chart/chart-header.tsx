import {
  ArrowDownRight as ArrowDownRightIcon,
  ArrowUpRight as ArrowUpRightIcon,
} from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { cn } from "../../cn";

function ChartCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chart-card"
      className={cn("flex w-full flex-col gap-4", className)}
      {...props}
    />
  );
}

type ChartChangeProps = React.ComponentProps<"span"> & {
  change: number;
  label?: React.ReactNode;
};

function formatChange(change: number) {
  const rounded = Math.round(Math.abs(change) * 10) / 10;
  return `${change < 0 ? "−" : "+"}${rounded}%`;
}

function ChartChange({ change, label, className, ...props }: ChartChangeProps) {
  const falling = change < 0;
  const Arrow = falling ? ArrowDownRightIcon : ArrowUpRightIcon;
  return (
    <span
      data-slot="chart-change"
      data-trend={falling ? "down" : "up"}
      className={cn("inline-flex items-center gap-1 text-xs text-muted-foreground", className)}
      {...props}
    >
      <span
        className={cn(
          "inline-flex items-center gap-0.5 font-medium tabular-nums",
          falling ? "text-destructive" : "text-good"
        )}
      >
        <Arrow weight="bold" aria-hidden className="size-3" />
        {formatChange(change)}
      </span>
      {label}
    </span>
  );
}

type ChartHeaderProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  value?: React.ReactNode;
  change?: number;
  changeLabel?: React.ReactNode;
  action?: React.ReactNode;
};

function ChartHeader({
  title,
  value,
  change,
  changeLabel,
  action,
  className,
  ...props
}: ChartHeaderProps) {
  return (
    <div
      data-slot="chart-header"
      className={cn("flex flex-wrap items-start justify-between gap-3", className)}
      {...props}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-xs text-muted-foreground">{title}</span>
        {value !== undefined && (
          <span
            key={String(value)}
            className="font-heading text-xl font-medium tracking-tight text-foreground tabular-nums duration-200 animate-in fade-in-0 slide-in-from-bottom-1 motion-reduce:slide-in-from-bottom-0"
          >
            {value}
          </span>
        )}
        {change !== undefined && <ChartChange change={change} label={changeLabel} />}
      </div>
      {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
    </div>
  );
}

export { ChartCard, ChartChange, ChartHeader };
