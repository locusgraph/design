"use client";

import { type VariantProps } from "class-variance-authority";
import * as ToggleGroupPrimitive from "radix-ui/toggle-group";
import * as React from "react";
import { cn } from "../cn";
import { SlidingIndicator, useSlidingIndicator } from "../motion/sliding-indicator";
import { toggleVariants } from "./toggle";

type ToggleGroupLayout = "segmented" | "joined" | "spaced";

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number;
    layout?: ToggleGroupLayout;
  }
>({
  size: "default",
  variant: "default",
  spacing: 0,
  layout: "joined",
});

const segmentedHeights = {
  default: "h-control",
  sm: "h-control-sm",
  lg: "h-control-lg",
};

const chosenItem = ':scope > [data-slot="toggle-group-item"][data-state="on"]';

function layoutOf(type: string, spacing: number): ToggleGroupLayout {
  if (spacing > 0) return "spaced";
  return type === "single" ? "segmented" : "joined";
}

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 0,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  VariantProps<typeof toggleVariants> & {
    spacing?: number;
  }) {
  const group = React.useRef<HTMLDivElement>(null);
  const layout = layoutOf(props.type, spacing);
  const segmented = layout === "segmented";
  const indicator = useSlidingIndicator(group, chosenItem, segmented);

  return (
    <ToggleGroupPrimitive.Root
      ref={group}
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-layout={layout}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        "group/toggle-group relative isolate flex w-fit items-center gap-[--spacing(var(--gap))] rounded-pill",
        segmented && ["p-[3px]", segmentedHeights[size ?? "default"]],
        segmented && variant === "outline" && "border border-input dark:bg-input/30",
        className
      )}
      {...props}
    >
      {segmented ? <SlidingIndicator indicatorRef={indicator} /> : null}
      <ToggleGroupContext.Provider value={{ variant, size, spacing, layout }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  );
}

const itemLayouts: Record<ToggleGroupLayout, string> = {
  segmented:
    "h-full border-0 bg-transparent data-[state=on]:bg-transparent dark:bg-transparent dark:data-[state=on]:bg-transparent [@media(hover:hover)_and_(pointer:fine)]:hover:bg-transparent dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-transparent [@media(hover:hover)_and_(pointer:fine)]:data-[state=on]:hover:bg-transparent",
  joined:
    "rounded-none first:rounded-l-pill last:rounded-r-pill active:not-disabled:scale-100 active:not-disabled:bg-accent data-[variant=outline]:border-l-0 data-[variant=outline]:first:border-l",
  spaced: "",
};

function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> & VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext);
  const layout = context.layout ?? "joined";

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        "w-auto min-w-0 shrink-0 px-3 focus:z-10 focus-visible:z-10",
        itemLayouts[layout],
        className
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
}

export { ToggleGroup, ToggleGroupItem };
