"use client";

import { CaretDown as ChevronDownIcon, CaretUpDown as UpDownIcon } from "@phosphor-icons/react/ssr";
import * as SelectPrimitive from "radix-ui/select";
import type * as React from "react";
import { cn } from "../../../cn";
import { SelectScrollDownButton, SelectScrollUpButton } from "./select-items";
import { type SelectVariant, SelectVariantContext, useSelectVariant } from "./select-variant";
import { useTriggerMorph } from "./use-trigger-morph";

function Select({
  variant = "default",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root> & { variant?: SelectVariant }) {
  return (
    <SelectVariantContext value={variant}>
      <SelectPrimitive.Root data-slot="select" {...props} />
    </SelectVariantContext>
  );
}

function SelectGroup({ ...props }: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue({ ...props }: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

const triggerVariants = {
  default:
    "rounded-md border border-input bg-transparent px-3 shadow-xs data-[size=default]:h-control data-[size=sm]:h-control-sm dark:bg-input/30 dark:hover:bg-input/50",
  pill: "rounded-pill bg-secondary pr-3 pl-4 font-medium text-secondary-foreground hover:bg-secondary/80 data-[size=default]:h-control data-[size=sm]:h-control-sm data-[size=sm]:pl-3",
};

function SelectTrigger({
  className,
  size = "default",
  label,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default";
  label?: React.ReactNode;
}) {
  const variant = useSelectVariant();
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      data-select-variant={variant}
      className={cn(
        "group/select-trigger flex w-fit items-center justify-between gap-2 py-2 text-sm whitespace-nowrap transition-[color,background-color,box-shadow,scale] duration-150 ease-out outline-none active:not-disabled:scale-[0.97] focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        triggerVariants[variant],
        className
      )}
      {...props}
    >
      {label ? (
        <span
          data-slot="select-trigger-label"
          className="font-normal text-muted-foreground transition-[opacity,filter] duration-150 ease-out group-data-[state=open]/select-trigger:opacity-0 group-data-[state=open]/select-trigger:blur-xs"
        >
          {label}
        </span>
      ) : null}
      {children}
      <SelectPrimitive.Icon asChild>
        {variant === "pill" ? (
          <UpDownIcon weight="bold" aria-hidden className="size-3.5 text-muted-foreground" />
        ) : (
          <ChevronDownIcon weight="bold" aria-hidden className="size-4 text-muted-foreground" />
        )}
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

const contentVariants = {
  default: "rounded-md",
  pill: "rounded-[min(var(--radius-pill),calc(var(--spacing-control)/2+0.25rem))] shadow-[0_1px_1px_color-mix(in_oklch,var(--locus-foreground)_4%,transparent),0_12px_32px_-12px_color-mix(in_oklch,var(--locus-foreground)_18%,transparent)]",
};

function SelectContent({
  className,
  children,
  position,
  align = "start",
  sideOffset,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  const variant = useSelectVariant();
  const surface = useTriggerMorph();
  const placement = position ?? (variant === "pill" ? "popper" : "item-aligned");
  const overTrigger = variant === "pill" && placement === "popper";
  const gap = sideOffset ?? (overTrigger ? 0 : 6);
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        ref={surface}
        data-slot="select-content"
        data-variant={variant}
        className={cn(
          "relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-x-hidden overflow-y-auto bg-popover text-popover-foreground ring-1 ring-border data-[state=closed]:locus-morph-out data-[state=open]:locus-morph-in",
          contentVariants[variant],
          overTrigger &&
            "-translate-x-1 data-[side=bottom]:-translate-y-[calc(var(--radix-select-trigger-height)+0.25rem)] data-[side=top]:translate-y-[calc(var(--radix-select-trigger-height)+0.25rem)]",
          className
        )}
        position={placement}
        align={align}
        sideOffset={placement === "popper" ? gap : undefined}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          className={cn(
            "p-1",
            placement === "popper" &&
              "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

export { Select, SelectContent, SelectGroup, SelectTrigger, SelectValue };
