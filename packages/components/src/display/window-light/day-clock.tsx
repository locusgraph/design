"use client";

import { Clock as ClockIcon, FastForward as FastForwardIcon } from "@phosphor-icons/react/ssr";
import { useIsClient } from "../../client/use-is-client";
import { cn } from "../../cn";
import { faceClasses } from "../../motion/morph-tray";
import { RollingText } from "../../motion/rolling-text";
import { type DayLook, formatMinutes } from "./daylight";

type DayClockProps = {
  minutes: number | null;
  look: DayLook;
  lapsing: boolean;
  onHold: () => void;
  onRelease: () => void;
};

function DayClock({ minutes, look, lapsing, onHold, onRelease }: DayClockProps) {
  const onClient = useIsClient();
  const time = minutes === null || !onClient ? "--:--" : formatMinutes(minutes);
  return (
    <button
      type="button"
      data-slot="window-light-clock"
      data-lapsing={lapsing || undefined}
      aria-label={`${time}, ${look.name}. Hold to play the day`}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        onHold();
      }}
      onPointerUp={onRelease}
      onPointerCancel={onRelease}
      onLostPointerCapture={onRelease}
      onKeyDown={(event) => {
        if ((event.key === " " || event.key === "Enter") && !event.repeat) {
          event.preventDefault();
          onHold();
        }
      }}
      onKeyUp={(event) => {
        if (event.key === " " || event.key === "Enter") onRelease();
      }}
      onBlur={onRelease}
      onContextMenu={(event) => event.preventDefault()}
      className={cn(
        "inline-flex h-control cursor-pointer touch-none items-center gap-2.5 rounded-pill bg-current/8 px-4 text-sm whitespace-nowrap ring-1 ring-current/15 backdrop-blur-md outline-none select-none locus-focus-ring",
        "transition-[scale] duration-160 ease-(--ease-locus-out) active:scale-[0.97] motion-reduce:active:scale-100 data-lapsing:scale-[0.97]"
      )}
    >
      <span className="grid size-4 [&_svg]:size-4">
        <ClockIcon
          weight="bold"
          aria-hidden
          className={cn("col-start-1 row-start-1", faceClasses(!lapsing))}
        />
        <FastForwardIcon
          weight="fill"
          aria-hidden
          className={cn("col-start-1 row-start-1", faceClasses(lapsing))}
        />
      </span>
      <span className="font-heading font-medium tabular-nums">{time}</span>
      <span aria-hidden className="size-1 rounded-pill bg-current opacity-40" />
      <span className="opacity-70">
        <RollingText text={look.name} direction={1} />
      </span>
    </button>
  );
}

export { DayClock };
