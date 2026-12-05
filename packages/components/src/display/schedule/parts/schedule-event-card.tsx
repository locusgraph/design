"use client";

import {
  LinkSimple as BookingIcon,
  Sparkle as PlacedIcon,
  Warning as WarningIcon,
} from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { cn } from "../../../cn";
import { Popover, PopoverContent, PopoverTrigger } from "../../../overlay/popover";
import { type ScheduleEvent, scheduleEventHue } from "../model/schedule-event";
import { formatScheduleSpan } from "../model/schedule-time";

type ScheduleEventCardProps = {
  event: ScheduleEvent;
  top: number;
  height: number;
  column: number;
  columns: number;
  dimmed?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  renderDetails?: (event: ScheduleEvent, close: () => void) => React.ReactNode;
  onSelect?: (event: ScheduleEvent) => void;
};

const shortCardHeight = 44;
const compactCardHeight = 100;

function eventLabel(event: ScheduleEvent) {
  return [
    event.title,
    formatScheduleSpan(event.start, event.end),
    event.flexible ? "flexible" : undefined,
  ]
    .filter(Boolean)
    .join(", ");
}

function cardBackground(event: ScheduleEvent, hue: string) {
  if (event.kind === "habit") {
    return "repeating-linear-gradient(135deg, transparent 0 5px, color-mix(in oklab, var(--locus-foreground) 5%, transparent) 5px 6px)";
  }
  const top = `color-mix(in oklab, ${hue} 9%, var(--locus-background))`;
  const bottom = `color-mix(in oklab, ${hue} 17%, var(--locus-background))`;
  return `linear-gradient(180deg, ${top}, ${bottom})`;
}

const glyphClassName = "mr-1 inline-block size-2.75 align-[-1px] text-(--hue)";

const hitClassName = "absolute inset-0 cursor-pointer rounded-[inherit] locus-focus-ring";

function EventHit({
  event,
  open,
  onOpenChange,
  renderDetails,
  onSelect,
}: Pick<ScheduleEventCardProps, "event" | "open" | "onOpenChange" | "renderDetails" | "onSelect">) {
  if (renderDetails) {
    return (
      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverTrigger asChild>
          <button type="button" className={hitClassName} aria-label={eventLabel(event)} />
        </PopoverTrigger>
        <PopoverContent
          side="right"
          align="start"
          sideOffset={8}
          collisionPadding={12}
          className="w-80 p-0"
        >
          {renderDetails(event, () => onOpenChange(false))}
        </PopoverContent>
      </Popover>
    );
  }
  if (!onSelect) return null;
  return (
    <button
      type="button"
      className={hitClassName}
      aria-label={eventLabel(event)}
      onClick={() => onSelect(event)}
    />
  );
}

function ScheduleEventCard({
  event,
  top,
  height,
  column,
  columns,
  dimmed,
  open,
  onOpenChange,
  renderDetails,
  onSelect,
}: ScheduleEventCardProps) {
  const hue = scheduleEventHue(event);
  const short = height < shortCardHeight;
  const compact = !short && height < compactCardHeight;
  const style = {
    "--hue": hue,
    top,
    height,
    left: `calc(${(column / columns) * 100}% + 4px)`,
    width: `calc(${100 / columns}% - 8px)`,
    background: cardBackground(event, hue),
  } as React.CSSProperties;

  return (
    <div
      data-slot="schedule-event"
      data-kind={event.kind ?? "meeting"}
      data-flexible={event.flexible ? "" : undefined}
      data-short={short ? "" : undefined}
      data-open={open ? "" : undefined}
      data-dimmed={dimmed ? "" : undefined}
      style={style}
      className={cn(
        "group/event absolute flex flex-col gap-0.5 overflow-hidden rounded-lg px-2.5 py-2 text-foreground",
        "shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--hue)_14%,transparent)]",
        "transition-[transform,box-shadow,opacity,filter] duration-200 ease-locus-out motion-reduce:transition-none",
        "active:scale-[0.98] motion-reduce:active:scale-100",
        "[@media(hover:hover)_and_(pointer:fine)]:hover:z-2 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--hue)_26%,transparent),0_6px_16px_-10px_color-mix(in_oklab,var(--hue)_55%,transparent)]",
        "data-flexible:shadow-none data-flexible:outline data-flexible:-outline-offset-1 data-flexible:outline-dashed data-flexible:outline-[color-mix(in_oklab,var(--hue)_50%,transparent)]",
        "data-open:z-3 data-open:shadow-[inset_0_0_0_1.5px_var(--hue),0_8px_20px_-10px_color-mix(in_oklab,var(--hue)_50%,transparent)]",
        "data-dimmed:opacity-30 data-dimmed:saturate-[0.3]",
        "data-short:flex-row data-short:items-center data-short:py-0",
        "data-[kind=habit]:text-muted-foreground"
      )}
    >
      <EventHit
        event={event}
        open={open}
        onOpenChange={onOpenChange}
        renderDetails={renderDetails}
        onSelect={onSelect}
      />
      <span
        className={cn(
          "pointer-events-none relative min-h-4 min-w-0 shrink text-[0.8125rem] leading-tight font-medium",
          short || compact ? "truncate" : "line-clamp-2"
        )}
      >
        {event.placed ? <PlacedIcon weight="fill" aria-hidden className={glyphClassName} /> : null}
        {event.kind === "booking" ? (
          <BookingIcon weight="bold" aria-hidden className={glyphClassName} />
        ) : null}
        {event.title}
      </span>
      {short ? null : (
        <span className="pointer-events-none relative shrink-0 truncate text-xs text-foreground/60 tabular-nums">
          {formatScheduleSpan(event.start, event.end)}
        </span>
      )}
      {event.warning ? (
        <span className="pointer-events-none absolute right-1.5 bottom-1.5 text-warn">
          <WarningIcon weight="fill" aria-hidden className="size-3" />
          <span className="sr-only">{event.warning}</span>
        </span>
      ) : null}
    </div>
  );
}

export { ScheduleEventCard, type ScheduleEventCardProps };
