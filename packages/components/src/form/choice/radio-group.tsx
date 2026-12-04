"use client";

import { Circle as CircleIcon } from "@phosphor-icons/react/ssr";
import * as RadioGroupPrimitive from "radix-ui/radio-group";
import * as React from "react";
import { cn } from "../../cn";

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  );
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "peer aspect-square size-4 shrink-0 rounded-pill border border-faint text-primary shadow-xs transition-[color,border-color,box-shadow,scale] duration-150 ease-locus-out active:not-disabled:scale-[0.97] motion-reduce:active:scale-100 locus-focus-ring data-[state=checked]:border-primary locus-label-hover:bg-foreground/5 locus-label-hover:data-[state=unchecked]:border-foreground/75 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex items-center justify-center transition-[opacity,scale] duration-150 ease-(--ease-locus-out) starting:scale-50 starting:opacity-0 motion-reduce:starting:scale-100"
      >
        <CircleIcon
          weight="fill"
          aria-hidden
          className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 fill-primary"
        />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}

export { RadioGroup, RadioGroupItem };
