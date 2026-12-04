"use client";

import type * as React from "react";
import { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import { settled } from "../../client/settled";
import { cn } from "../../cn";
import { trayRule } from "../../motion/morph-tray";
import { useMeasuredHeight } from "../../motion/use-measured-height";
import { useMeasuredWidth } from "../../motion/use-measured-width";
import {
  type GroupColor,
  type GroupPerson,
  type GroupStep,
  groupColors,
  type NewGroup,
} from "./create-group-parts";
import { flyBackToRow } from "./group-avatars";
import { GroupFooter, GroupHeader } from "./group-bars";
import { NamePane, PeoplePane } from "./group-panes";
import { useStepEffects } from "./steps/use-step-effects";

type CreateGroupProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  people: GroupPerson[];
  colors?: GroupColor[];
  label?: string;
  placeholder?: string;
  defaultStep?: "closed" | "people" | "name";
  defaultMembers?: string[];
  onCreate?: (group: NewGroup) => void | Promise<void>;
  onMembersChange?: (members: GroupPerson[]) => void;
  onCancel?: () => void;
  disabled?: boolean;
};

function CreateGroup({
  people,
  colors = groupColors,
  label = "New group",
  placeholder = "Group name",
  defaultStep = "closed",
  defaultMembers = [],
  onCreate,
  onMembersChange,
  onCancel,
  disabled = false,
  className,
  ...props
}: CreateGroupProps) {
  const [step, setStep] = useState<GroupStep>(defaultStep);
  const [picked, setPicked] = useState(defaultMembers);
  const [name, setName] = useState("");
  const [color, setColor] = useState(0);
  const [pane, setPane] = useState<"people" | "name">(defaultStep === "name" ? "name" : "people");
  const [opens, setOpens] = useState(defaultStep === "closed" ? 0 : 1);
  const [closedRef, closedWidth] = useMeasuredWidth<HTMLSpanElement>();
  const [peopleRef, peopleHeight] = useMeasuredHeight<HTMLDivElement>();
  const [nameRef, nameHeight] = useMeasuredHeight<HTMLDivElement>();
  const trigger = useRef<HTMLButtonElement>(null);
  const section = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const latestPicked = useRef(picked);
  const closeAfterCreated = useCallback(() => setStep("closed"), []);

  useLayoutEffect(() => {
    latestPicked.current = picked;
  }, [picked]);
  const sectionId = useId();
  const open = step !== "closed";
  const naming = pane === "name";
  const members = picked.flatMap((id) => people.filter((person) => person.id === id));
  const ready = step === "people" ? members.length > 0 : name.trim().length > 0;
  const paneHeight = naming ? nameHeight : peopleHeight;

  useStepEffects(step, closeAfterCreated, { section, input, trigger });

  const start = () => {
    setPicked([]);
    setName("");
    setColor(0);
    setPane("people");
    setOpens((count) => count + 1);
    setStep("people");
  };
  const cancel = () => {
    setStep("closed");
    onCancel?.();
  };
  const toggle = (id: string) => {
    const current = latestPicked.current;
    const removing = current.includes(id);
    if (removing) flyBackToRow(section.current?.parentElement, id);
    const next = removing ? current.filter((each) => each !== id) : [...current, id];
    latestPicked.current = next;
    setPicked(next);
    onMembersChange?.(next.flatMap((each) => people.filter((person) => person.id === each)));
  };
  const create = async () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setStep("creating");
    const made = await settled(() => onCreate?.({ name: trimmed, members, color: colors[color] }));
    setStep(made ? "created" : "name");
  };
  const advance = () => {
    if (!ready) return;
    if (step === "people") {
      setPane("name");
      setStep("name");
    } else if (step === "name") create();
  };

  return (
    <div
      data-slot="create-group"
      data-state={step}
      onKeyDown={(event) => {
        if (event.key === "Escape" && (step === "people" || step === "name")) cancel();
      }}
      className={cn(
        "inline-flex flex-col overflow-clip [transition:width_340ms_var(--ease-locus-drawer),border-radius_340ms_var(--ease-locus-drawer)] motion-reduce:transition-none",
        trayRule,
        open ? "rounded-xl" : "rounded-[calc(var(--spacing-control)/2+1px)]",
        className
      )}
      style={{ width: open ? "18rem" : `calc(${closedWidth} + 2px)` }}
      {...props}
    >
      <GroupHeader
        step={step}
        label={label}
        members={members}
        disabled={disabled}
        sectionId={sectionId}
        triggerRef={trigger}
        measureRef={closedRef}
        onStart={start}
        onCancel={cancel}
      />
      <div
        id={sectionId}
        ref={section}
        inert={!open}
        className="overflow-clip transition-[height] duration-[340ms] ease-(--ease-locus-drawer) motion-reduce:transition-none"
        style={{ height: open ? `calc(${paneHeight}px + var(--spacing-control))` : "0px" }}
      >
        <div className="flex h-full w-[calc(18rem-2px)] flex-col">
          <div className="relative min-h-0 flex-1">
            <PeoplePane
              paneRef={peopleRef}
              shown={!naming}
              people={people}
              picked={picked}
              onToggle={toggle}
              revealKey={opens}
            />
            <NamePane
              paneRef={nameRef}
              inputRef={input}
              shown={naming}
              busy={step !== "name"}
              name={name}
              onNameChange={setName}
              onSubmit={advance}
              colors={colors}
              color={color}
              onColorChange={setColor}
              placeholder={placeholder}
            />
          </div>
          <GroupFooter
            step={step}
            ready={ready}
            count={members.length}
            onBack={() => {
              setPane("people");
              setStep("people");
            }}
            onAdvance={advance}
          />
        </div>
      </div>
    </div>
  );
}

export {
  type GroupColor,
  type GroupPerson,
  groupColors,
  type NewGroup,
} from "./create-group-parts";
export { CreateGroup, type CreateGroupProps };
