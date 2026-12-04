"use client";

import type * as React from "react";
import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "../../cn";
import { DayClock } from "./day-clock";
import { lookAt } from "./daylight";
import { Grain, Headlights, Weather } from "./layers/atmosphere";
import { Blinds, type Size } from "./layers/blinds";
import { FocusFalloff, WallFade } from "./layers/depth";
import { Foliage } from "./layers/foliage";
import { useDayTime } from "./use-day-time";

type WindowLightProps = React.ComponentProps<"div"> & {
  time?: Date;
  sunrise?: number;
  sunset?: number;
  clock?: boolean;
  clockClassName?: string;
};

function useBoxSize() {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size>({ width: 1280, height: 800 });
  useLayoutEffect(() => {
    const element = box.current;
    if (!element) return;
    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [box, size] as const;
}

const stageMinimum = { width: 1100, height: 700 };

function stageFor(size: Size) {
  const zoom = Math.max(
    1,
    stageMinimum.width / Math.max(size.width, 1),
    stageMinimum.height / Math.max(size.height, 1)
  );
  return { zoom, width: size.width * zoom, height: size.height * zoom };
}

function WindowLight({
  time,
  sunrise = 6.5,
  sunset = 19,
  clock = true,
  clockClassName,
  className,
  style,
  children,
  ...props
}: WindowLightProps) {
  const { minutes, lapsing, gliding, startLapse, stopLapse } = useDayTime(time);
  const [box, size] = useBoxSize();
  const stage = stageFor(size);
  const look = lookAt(minutes ?? 12 * 60, sunrise, sunset);
  const moving = lapsing || gliding;
  const ready = minutes !== null;
  const colorMotion =
    !moving && "transition-colors duration-[3s] ease-locus-in-out motion-reduce:duration-500";

  return (
    <div
      data-slot="window-light"
      data-phase={look.name.toLowerCase().replace(" ", "-")}
      className={cn("relative isolate overflow-clip", colorMotion, className)}
      style={{ backgroundColor: look.lit, color: look.ink, ...style }}
      {...props}
    >
      <div
        ref={box}
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 overflow-clip transition-opacity duration-[1.2s] ease-locus-out",
          !ready && "opacity-0"
        )}
      >
        <div
          className="absolute top-0 left-0 origin-top-left overflow-clip [container-type:size] [filter:opacity(1)]"
          style={{ width: stage.width, height: stage.height, scale: 1 / stage.zoom }}
        >
          <div
            className={cn("absolute inset-0", colorMotion)}
            style={{ backgroundColor: look.lit }}
          />
          <Weather running={ready && !look.night}>
            <Blinds look={look} size={stage} moving={moving} />
            <Foliage look={look} size={stage} moving={moving} />
          </Weather>
          <FocusFalloff />
          <WallFade look={look} narrow={size.width < 600} moving={moving} />
          <Headlights active={ready && look.night && !moving} />
          <div
            className={cn("absolute inset-0 mix-blend-multiply", colorMotion)}
            style={{ backgroundColor: look.tint }}
          />
          <div
            className="absolute inset-0 transition-opacity duration-[1.6s]"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 50% 45%, transparent 50%, rgb(0 0 0 / 0.5))",
              opacity: look.night ? 0.8 : 0,
            }}
          />
        </div>
        <Grain night={look.night} />
      </div>
      {children}
      {clock ? (
        <div className={cn("absolute bottom-4 left-4", clockClassName)}>
          <DayClock
            minutes={minutes}
            look={look}
            lapsing={lapsing}
            onHold={startLapse}
            onRelease={stopLapse}
          />
        </div>
      ) : null}
    </div>
  );
}

export { WindowLight, type WindowLightProps };
