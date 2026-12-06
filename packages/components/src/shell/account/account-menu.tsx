"use client";

import * as React from "react";
import { cn } from "../../cn";
import { Avatar, AvatarFallback, AvatarImage } from "../../display/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../overlay/menu/dropdown-menu";
import {
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "../../overlay/menu/dropdown-menu-choice";
import { DropdownMenuLabel, DropdownMenuSeparator } from "../../overlay/menu/dropdown-menu-item";
import { type Presence, PresenceDot, presenceLabels } from "./presence-dot";

type AccountMenuProps = {
  name: string;
  email?: string;
  initials?: string;
  avatarSrc?: string;
  presence?: Presence;
  defaultPresence?: Presence;
  onPresenceChange?: (presence: Presence) => void;
  showPresence?: boolean;
  children?: React.ReactNode;
  className?: string;
};

const presenceOrder: Presence[] = ["available", "away", "dnd", "offline"];

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function isPresence(value: string): value is Presence {
  return presenceOrder.includes(value as Presence);
}

function AccountMenu({
  name,
  email,
  initials,
  avatarSrc,
  presence: presenceProp,
  defaultPresence = "available",
  onPresenceChange,
  showPresence = true,
  children,
  className,
}: AccountMenuProps) {
  const [ownPresence, setOwnPresence] = React.useState(defaultPresence);
  const presence = presenceProp ?? ownPresence;
  const changePresence = (value: string) => {
    if (!isPresence(value)) return;
    setOwnPresence(value);
    onPresenceChange?.(value);
  };
  const triggerLabel = showPresence ? `${name}, ${presenceLabels[presence]}` : name;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          data-slot="account-menu-trigger"
          aria-label={triggerLabel}
          className={cn(
            "relative inline-flex rounded-pill locus-focus-ring transition-[scale,box-shadow] duration-150 ease-locus-out active:scale-[0.95] motion-reduce:active:scale-100 data-[state=open]:shadow-[0_0_0_2px_var(--locus-muted)] [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_0_0_2px_var(--locus-muted)]",
            className
          )}
        >
          <Avatar className="size-7">
            {avatarSrc && <AvatarImage src={avatarSrc} alt="" />}
            <AvatarFallback className="bg-[color-mix(in_oklab,var(--locus-interactive)_14%,var(--locus-muted))] text-2xs font-semibold text-foreground">
              {initials ?? initialsOf(name)}
            </AvatarFallback>
          </Avatar>
          {showPresence && (
            <PresenceDot
              presence={presence}
              className="absolute -right-px -bottom-px size-2.5 ring-2 ring-background"
            />
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" data-slot="account-menu" className="w-60">
        <DropdownMenuLabel className="grid gap-0.5 py-2">
          <span className="truncate text-sm font-semibold text-foreground">{name}</span>
          {email && (
            <span className="truncate text-xs font-normal text-muted-foreground">{email}</span>
          )}
        </DropdownMenuLabel>
        {showPresence && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={presence} onValueChange={changePresence}>
              {presenceOrder.map((option) => (
                <DropdownMenuRadioItem key={option} value={option} className="gap-2.5">
                  <PresenceDot presence={option} />
                  {presenceLabels[option]}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </>
        )}
        {children && <DropdownMenuSeparator />}
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { AccountMenu, type AccountMenuProps };
