"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as TogglePrimitive from "radix-ui/toggle";
import * as React from "react";
import { cn } from "../cn";

const toggleVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-pill font-heading text-sm font-medium whitespace-nowrap text-muted-foreground transition-[color,background-color,border-color,scale] duration-150 ease-locus-out locus-focus-ring active:not-disabled:scale-[0.97] motion-reduce:active:scale-100 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=on]:bg-foreground/10 data-[state=on]:text-foreground dark:data-[state=on]:bg-foreground/10 dark:aria-invalid:ring-destructive/40 [@media(hover:hover)_and_(pointer:fine)]:data-[state=on]:hover:bg-foreground/15 motion-reduce:active:not-disabled:scale-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-input bg-transparent dark:bg-input/30",
      },
      size: {
        default: "h-control min-w-control px-2.5",
        sm: "h-control-sm min-w-control-sm px-2",
        lg: "h-control-lg min-w-control-lg px-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Toggle({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
