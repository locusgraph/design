"use client";

import {
  Check as CheckIcon,
  CloudCheck as CloudIcon,
  WarningCircle as WarningIcon,
} from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { cn } from "../../cn";
import { Spinner } from "../../display/status/spinner";

type Status = "idle" | "working" | "done" | "error";

const iconLayer =
  "col-start-1 row-start-1 flex items-center justify-center transition-[opacity,scale,filter] duration-150 ease-locus-out motion-reduce:transition-opacity";
const iconHidden = "scale-50 opacity-0 blur-[2px] motion-reduce:scale-100 motion-reduce:blur-none";

function StatusIcon({ status, icon }: { status: Status; icon?: React.ReactNode }) {
  const layers: [Status, React.ReactNode][] = [
    ["idle", icon ?? <CloudIcon weight="bold" />],
    ["working", <Spinner key="working" className="size-3.5" />],
    ["done", <CheckIcon key="done" weight="bold" />],
    ["error", <WarningIcon key="error" weight="bold" />],
  ];
  return (
    <span aria-hidden data-slot="status-pill-icon" className="grid size-4 shrink-0 [&_svg]:size-4">
      {layers.map(([layer, glyph]) => (
        <span key={layer} className={cn(iconLayer, status !== layer && iconHidden)}>
          {glyph}
        </span>
      ))}
    </span>
  );
}

export { type Status, StatusIcon };
