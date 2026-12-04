"use client";

import { Minus as MinusIcon, Trash as TrashIcon } from "@phosphor-icons/react/ssr";
import { cn } from "../../cn";

type QuantitySize = "sm" | "default" | "lg";

const keySizes = {
  sm: { icon: "icon-sm", text: "sm", width: "var(--spacing-control-sm)", inset: "px-3" },
  default: { icon: "icon", text: "default", width: "var(--spacing-control)", inset: "px-4" },
  lg: { icon: "icon-lg", text: "lg", width: "var(--spacing-control-lg)", inset: "px-5" },
} as const;

const swapIcon =
  "col-start-1 row-start-1 transition-[opacity,scale,filter] duration-200 ease-locus-out motion-reduce:transition-opacity";
const swapIconHidden =
  "scale-50 opacity-0 blur-[1px] motion-reduce:scale-100 motion-reduce:blur-none";

function RemoveIcon({ lastOne }: { lastOne: boolean }) {
  return (
    <span aria-hidden className="grid">
      <TrashIcon weight="bold" className={cn(swapIcon, !lastOne && swapIconHidden)} />
      <MinusIcon weight="bold" className={cn(swapIcon, lastOne && swapIconHidden)} />
    </span>
  );
}

function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

export { formatUsd, keySizes, type QuantitySize, RemoveIcon };
