import {
  Avatar,
  AvatarFallback,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@locusgraph/components";
import {
  UserCircle as ProfileIcon,
  GearSix as SettingsIcon,
  Keyboard as ShortcutsIcon,
  SignOut as SignOutIcon,
} from "@phosphor-icons/react/ssr";
import { useState } from "react";

type Presence = "available" | "away" | "dnd" | "offline";

const presenceOptions: { value: Presence; label: string; detail: string }[] = [
  { value: "available", label: "Available", detail: "Active now" },
  { value: "away", label: "Away", detail: "Back soon" },
  { value: "dnd", label: "Do not disturb", detail: "Notifications paused" },
  { value: "offline", label: "Appear offline", detail: "Hidden from the team" },
];

const presenceColor: Record<Presence, string> = {
  available: "bg-good",
  away: "bg-warn",
  dnd: "bg-destructive",
  offline: "bg-background shadow-[inset_0_0_0_1.5px_var(--locus-faint)]",
};

function PresenceDot({ presence, className }: { presence: Presence; className?: string }) {
  return (
    <span
      data-slot="presence-dot"
      data-status={presence}
      aria-hidden
      className={`relative inline-grid size-2 shrink-0 place-items-center rounded-pill transition-[background-color,box-shadow] duration-200 ease-locus-out ${presenceColor[presence]} ${className ?? ""}`}
    >
      {presence === "dnd" && <span className="h-px w-1 bg-background" />}
    </span>
  );
}

function presenceDetail(presence: Presence) {
  return presenceOptions.find((option) => option.value === presence)?.detail ?? "";
}

function WorkspaceAccount({ name = "Pema Wangmo", email = "pema@phel.studio" }) {
  const [presence, setPresence] = useState<Presence>("available");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`${name}, ${presenceDetail(presence)}`}
          className="relative inline-flex rounded-pill locus-focus-ring transition-[scale,box-shadow] duration-150 ease-locus-out active:scale-[0.95] motion-reduce:active:scale-100 data-[state=open]:shadow-[0_0_0_2px_var(--locus-muted)] [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_0_0_2px_var(--locus-muted)]"
        >
          <Avatar className="size-7">
            <AvatarFallback className="bg-[color-mix(in_oklab,var(--locus-interactive)_14%,var(--locus-muted))] text-2xs font-semibold text-foreground">
              PW
            </AvatarFallback>
          </Avatar>
          <PresenceDot
            presence={presence}
            className="absolute -right-px -bottom-px size-2.5 ring-2 ring-background"
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="grid gap-0.5 py-2">
          <span className="text-sm font-semibold text-foreground">{name}</span>
          <span className="truncate text-xs font-normal text-muted-foreground">{email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={presence}
          onValueChange={(value) => setPresence(value as Presence)}
        >
          {presenceOptions.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value} className="gap-2.5">
              <PresenceDot presence={option.value} />
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <ProfileIcon weight="bold" aria-hidden />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SettingsIcon weight="bold" aria-hidden />
            Settings
            <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <ShortcutsIcon weight="bold" aria-hidden />
            Keyboard shortcuts
            <DropdownMenuShortcut>?</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <SignOutIcon weight="bold" aria-hidden />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { WorkspaceAccount };
