"use client";

import {
  CaretLeft as BackIcon,
  Check as CheckIcon,
  Users as UsersIcon,
  X as XIcon,
} from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { cn } from "../../cn";
import { Spinner } from "../../display/status/spinner";
import { faceClasses, MorphCell } from "../../motion/morph-tray";
import { RollingText } from "../../motion/rolling-text";
import { useMeasuredWidth } from "../../motion/use-measured-width";
import { Button } from "../button";
import { GroupAvatars } from "./group-avatars";
import { type GroupPerson, type GroupStep, stepTitles } from "./group-parts";

type GroupHeaderProps = {
  step: GroupStep;
  label: string;
  members: GroupPerson[];
  disabled: boolean;
  sectionId: string;
  triggerRef: React.Ref<HTMLButtonElement>;
  measureRef: React.Ref<HTMLSpanElement>;
  onStart: () => void;
  onCancel: () => void;
};

function GroupHeader({
  step,
  label,
  members,
  disabled,
  sectionId,
  triggerRef,
  measureRef,
  onStart,
  onCancel,
}: GroupHeaderProps) {
  const open = step !== "closed";
  const created = step === "created";
  return (
    <div className="flex items-center">
      <div
        className={cn(
          "relative flex h-control min-w-0 flex-1 items-center gap-2 rounded-pill bg-secondary pr-1.5 pl-4 font-heading text-sm font-medium text-secondary-foreground transition-[background-color,scale] duration-150 ease-out",
          !open &&
            "has-[>button:active:not(:disabled)]:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:has-[>button:hover:not(:disabled)]:bg-secondary/80"
        )}
      >
        <span aria-hidden className="grid size-4 shrink-0 [&>svg]:size-4">
          <UsersIcon weight="bold" className={faceClasses(!created)} />
          <CheckIcon weight="bold" className={faceClasses(created)} />
        </span>
        <span aria-live="polite" className="min-w-0 truncate">
          <RollingText text={open ? stepTitles[step] : label} direction={open ? 1 : -1} />
        </span>
        {open && members.length > 0 ? <GroupAvatars members={members} /> : null}
        <button
          ref={triggerRef}
          type="button"
          disabled={disabled}
          inert={open}
          aria-expanded={open}
          aria-controls={sectionId}
          onClick={onStart}
          className="absolute inset-0 rounded-pill outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-50"
        >
          <span className="sr-only">{label}</span>
        </button>
        <span
          ref={measureRef}
          aria-hidden
          className="invisible absolute flex items-center gap-2 px-4 whitespace-nowrap"
        >
          <span className="size-4" />
          {label}
        </span>
      </div>
      <MorphCell
        shown={step === "people" || step === "name"}
        width="var(--spacing-control)"
        className={cn(open && "ml-1")}
      >
        <Button variant="secondary" size="icon" aria-label="Cancel" onClick={onCancel}>
          <XIcon weight="bold" aria-hidden />
        </Button>
      </MorphCell>
    </div>
  );
}

const primaryLabels: Record<GroupStep, string> = {
  closed: "Next",
  people: "Next",
  name: "Create group",
  creating: "Creating",
  created: "Created",
};

type GroupFooterProps = {
  step: GroupStep;
  ready: boolean;
  count: number;
  onBack: () => void;
  onAdvance: () => void;
};

function GroupFooter({ step, ready, count, onBack, onAdvance }: GroupFooterProps) {
  const [backRef, backWidth] = useMeasuredWidth<HTMLSpanElement>();
  const naming = step === "name";
  const settled = step === "creating" || step === "created";
  return (
    <div className="flex shrink-0">
      <MorphCell shown={naming} width={backWidth} className={cn(naming && "mr-1")}>
        <Button variant="secondary" className="px-0" onClick={onBack}>
          <span ref={backRef} className="inline-flex items-center gap-1.5 pr-4 pl-3">
            <BackIcon weight="bold" aria-hidden />
            Back
          </span>
        </Button>
      </MorphCell>
      <Button
        disabled={!ready && !settled}
        aria-busy={step === "creating" || undefined}
        onClick={settled ? undefined : onAdvance}
        className="min-w-0 flex-1 gap-2"
      >
        {step === "creating" ? <Spinner /> : null}
        {step === "created" ? <CheckIcon weight="bold" aria-hidden /> : null}
        <RollingText text={primaryLabels[step]} direction={1} />
        {step === "people" ? (
          <span className="rounded-pill bg-white/15 px-1.5 text-xs tabular-nums">
            <RollingText text={String(count)} direction={1} />
          </span>
        ) : null}
      </Button>
    </div>
  );
}

export { GroupFooter, GroupHeader };
