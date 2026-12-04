"use client";

import { Bell as BellIcon, BellRinging as BellRingingIcon } from "@phosphor-icons/react/ssr";
import * as React from "react";
import { Button } from "../../action/button";
import { cn } from "../../cn";

type NotificationBellProps = Omit<React.ComponentProps<typeof Button>, "children"> & {
  count?: number;
  max?: number;
  indicator?: "count" | "dot" | "none";
  ringKey?: number;
  label?: string;
};

function NotificationBell({
  count = 0,
  max = 9,
  indicator = "count",
  ringKey = 0,
  label = "Notifications",
  size = "icon-sm",
  variant = "ghost",
  className,
  ...props
}: NotificationBellProps) {
  const shown = count > max ? `${max}+` : String(count);
  const BellGlyph = ringKey > 0 && count > 0 ? BellRingingIcon : BellIcon;

  return (
    <Button
      data-slot="notification-bell"
      variant={variant}
      size={size}
      aria-label={count > 0 ? `${label}, ${count} new` : label}
      className={cn("group/bell relative", className)}
      {...props}
    >
      <BellGlyph
        key={ringKey}
        weight="bold"
        aria-hidden
        data-ring={ringKey > 0 ? "" : undefined}
        className={cn(
          "origin-[50%_8%] transition-[rotate,scale] duration-150 ease-locus-out data-ring:animate-[locus-ring_600ms_cubic-bezier(0.36,0.07,0.19,0.97)]",
          `[@media(hover:hover)_and_(pointer:fine)]:group-hover/bell:rotate-12 [@media(hover:hover)_and_(pointer:fine)]:group-hover/bell:scale-106`
        )}
      />
      {indicator === "count" && count > 0 ? (
        <span
          key={shown}
          aria-hidden
          className="pointer-events-none absolute -top-0.5 -right-0.5 grid h-[15px] min-w-[15px] animate-[locus-pop_220ms_var(--ease-locus-out)] place-items-center rounded-pill bg-interactive px-1 text-3xs leading-none font-semibold text-background tabular-nums ring-2 ring-background"
        >
          {shown}
        </span>
      ) : null}
      {indicator === "dot" && count > 0 ? (
        <span
          aria-hidden
          className="pointer-events-none absolute top-1 right-1 size-2 animate-[locus-pop_220ms_var(--ease-locus-out)] rounded-pill bg-interactive ring-2 ring-background"
        />
      ) : null}
    </Button>
  );
}

export { NotificationBell, type NotificationBellProps };
