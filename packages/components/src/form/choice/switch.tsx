"use client";

import * as SwitchPrimitive from "radix-ui/switch";
import * as React from "react";
import { cn } from "../../cn";

function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer inline-flex h-5 w-9 shrink-0 items-center rounded-pill border border-transparent px-px transition-[background-color,scale] duration-150 ease-locus-out outline-none active:not-disabled:scale-[0.97] motion-reduce:active:scale-100 motion-reduce:active:not-disabled:scale-100",
        "data-[state=checked]:bg-primary data-[state=unchecked]:bg-faint",
        "locus-focus-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-4 rounded-pill bg-background shadow-sm ring-0 transition-transform duration-200 ease-(--ease-locus-out) motion-reduce:transition-none",
          "data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0"
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
