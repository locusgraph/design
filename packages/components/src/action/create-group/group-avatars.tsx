"use client";

import { useLayoutEffect, useRef } from "react";
import { cn } from "../../cn";
import {
  drawerEase,
  type GroupPerson,
  initialsOf,
  personColor,
  prefersReducedMotion,
} from "./group-parts";

function centreOf(rect: DOMRect) {
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function flyFromRow(element: HTMLElement, personId: string) {
  const root = element.closest('[data-slot="create-group"]');
  const source = root?.querySelector<HTMLElement>(`[data-avatar-source="${CSS.escape(personId)}"]`);
  if (!source) return;
  const from = source.getBoundingClientRect();
  const to = element.getBoundingClientRect();
  if (!from.width || !to.width) return;
  const start = centreOf(from);
  const end = centreOf(to);
  element.animate(
    [
      {
        transform: `translate(${start.x - end.x}px, ${start.y - end.y}px) scale(${from.width / to.width})`,
      },
      { transform: "none" },
    ],
    { duration: 380, easing: drawerEase }
  );
}

function flyBackToRow(root: Element | null | undefined, personId: string) {
  const id = CSS.escape(personId);
  const chip = root?.querySelector<HTMLElement>(`[data-avatar-chip="${id}"]`);
  const target = root?.querySelector<HTMLElement>(`[data-avatar-source="${id}"]`);
  if (!chip || !target || prefersReducedMotion()) return;
  const from = chip.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const ghost = chip.cloneNode(true) as HTMLElement;
  Object.assign(ghost.style, {
    position: "fixed",
    left: `${from.left}px`,
    top: `${from.top}px`,
    margin: "0",
    zIndex: "50",
    pointerEvents: "none",
  });
  document.body.append(ghost);
  const start = centreOf(from);
  const end = centreOf(to);
  const flight = ghost.animate(
    [
      { transform: "none", opacity: 1 },
      {
        transform: `translate(${end.x - start.x}px, ${end.y - start.y}px) scale(${to.width / from.width})`,
        opacity: 0,
      },
    ],
    { duration: 280, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
  );
  flight.onfinish = () => ghost.remove();
  flight.oncancel = () => ghost.remove();
}

function slideFrom(element: HTMLElement, previousLeft: number) {
  const shift = previousLeft - element.getBoundingClientRect().left;
  if (Math.abs(shift) < 0.5) return;
  element.animate([{ translate: `${shift}px 0` }, { translate: "0 0" }], {
    duration: 260,
    easing: drawerEase,
  });
}

function HeaderAvatar({
  person,
  layoutKey,
  index,
}: {
  person: GroupPerson;
  layoutKey: string;
  index: number;
}) {
  const self = useRef<HTMLLIElement>(null);
  const lastLeft = useRef<number | null>(null);

  useLayoutEffect(() => {
    const element = self.current;
    if (!element || !layoutKey) return;
    if (!prefersReducedMotion()) {
      if (lastLeft.current === null) flyFromRow(element, person.id);
      else slideFrom(element, lastLeft.current);
    }
    lastLeft.current = element.getBoundingClientRect().left;
  }, [layoutKey, person.id]);

  return (
    <li
      ref={self}
      data-avatar-chip={person.id}
      title={person.name}
      className={cn(
        "flex size-control-xs shrink-0 items-center justify-center rounded-pill text-[0.625rem] font-semibold text-foreground/70 ring-2 ring-secondary",
        index > 0 && "-ml-2"
      )}
      style={{ backgroundColor: personColor(person), zIndex: index + 1 }}
    >
      <span aria-hidden>{initialsOf(person.name, person.initials)}</span>
      <span className="sr-only">{person.name}</span>
    </li>
  );
}

function GroupAvatars({ members, max = 3 }: { members: GroupPerson[]; max?: number }) {
  const shown = members.slice(-max);
  const hidden = members.length - shown.length;
  const layoutKey = members.map((member) => member.id).join(" ");
  return (
    <ul aria-label={`${members.length} selected`} className="ml-auto flex shrink-0 items-center">
      {hidden > 0 ? (
        <li className="mr-1 text-xs font-medium text-muted-foreground tabular-nums">+{hidden}</li>
      ) : null}
      {shown.map((member, index) => (
        <HeaderAvatar key={member.id} person={member} layoutKey={layoutKey} index={index} />
      ))}
    </ul>
  );
}

export { flyBackToRow, GroupAvatars };
