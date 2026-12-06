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

function roundChange(change: number) {
  return Math.round(change * 10) / 10;
}

function trendOf(rounded: number) {
  if (rounded < 0) return "down";
  if (rounded > 0) return "up";
  return "flat";
}

function formatChange(rounded: number) {
  if (rounded === 0) return "0%";
  return `${rounded < 0 ? "−" : "+"}${Math.abs(rounded)}%`;
}

const trendTone = { down: "text-destructive", up: "text-good", flat: "text-muted-foreground" };

function ChartChange({ change, label, className, ...props }: ChartChangeProps) {
  const rounded = roundChange(change);
  const trend = trendOf(rounded);
  const Arrow = trend === "down" ? ArrowDownRightIcon : ArrowUpRightIcon;
  return (
    <span
      data-slot="chart-change"
      data-trend={trend}
      className={cn("inline-flex items-center gap-1 text-xs text-muted-foreground", className)}
      {...props}
    >
      <span
        className={cn(
          "inline-flex items-center gap-0.5 font-medium tabular-nums",
          trendTone[trend]
        )}
      >
        {trend === "flat" ? null : <Arrow weight="bold" aria-hidden className="size-3" />}
        {formatChange(rounded)}
      </span>
      {label}
    </span>
  );
}

type ChartHeaderProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  value?: React.ReactNode;
  valueKey?: React.Key;
  change?: number;
  changeLabel?: React.ReactNode;
  action?: React.ReactNode;
};

function ChartHeader({
  title,
  value,
  valueKey,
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
            key={valueKey}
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
