"use client";

import { Check as CheckIcon, Minus as MinusIcon } from "@phosphor-icons/react/ssr";
import * as CheckboxPrimitive from "radix-ui/checkbox";
import * as React from "react";
import { cn } from "../../cn";

function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer size-4 shrink-0 rounded-sm border border-faint shadow-xs transition-[background-color,border-color,color,box-shadow,scale] duration-150 ease-locus-out outline-none active:not-disabled:scale-[0.97] motion-reduce:active:scale-100",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
        "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
        "locus-label-hover:data-[state=unchecked]:border-foreground/75 locus-label-hover:data-[state=unchecked]:bg-foreground/5",
        "locus-label-hover:data-[state=checked]:border-primary/90 locus-label-hover:data-[state=checked]:bg-primary/90 locus-label-hover:data-[state=indeterminate]:border-primary/90 locus-label-hover:data-[state=indeterminate]:bg-primary/90",
        "locus-focus-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="group/indicator flex items-center justify-center text-current transition-[opacity,scale] duration-150 ease-(--ease-locus-out) starting:scale-50 starting:opacity-0 motion-reduce:starting:scale-100"
      >
        <CheckIcon
          weight="bold"
          aria-hidden
          className="size-3.5 group-data-[state=indeterminate]/indicator:hidden"
        />
        <MinusIcon
          weight="bold"
          aria-hidden
          className="hidden size-3.5 group-data-[state=indeterminate]/indicator:block"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
