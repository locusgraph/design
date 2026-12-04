"use client";

import { cn } from "../../../cn";
import { Avatar, AvatarFallback, AvatarImage } from "../../../display/avatar";
import type { Notification, NotificationTone } from "../model/notification-model";

const toneClasses: Record<NotificationTone, string> = {
  default: "bg-muted text-muted-foreground",
  interactive: "bg-interactive/12 text-interactive",
  good: "bg-good/12 text-good",
  warn: "bg-warn/12 text-warn",
  destructive: "bg-destructive/12 text-destructive",
  memory: "bg-memory/12 text-memory",
};

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function NotificationGlyph({ item }: { item: Notification }) {
  if (item.icon || !item.actor) {
    const GlyphIcon = item.icon;
    return (
      <span
        className={cn(
          "grid size-7 shrink-0 place-items-center rounded-pill",
          toneClasses[item.tone ?? "default"]
        )}
      >
        {GlyphIcon ? <GlyphIcon weight="bold" aria-hidden className="size-3.5" /> : null}
      </span>
    );
  }
  return (
    <Avatar className="size-7">
      {item.actor.avatar ? <AvatarImage src={item.actor.avatar} alt="" /> : null}
      <AvatarFallback className="text-[0.625rem]">
        {item.actor.initials ?? initialsOf(item.actor.name)}
      </AvatarFallback>
    </Avatar>
  );
}

export { NotificationGlyph };
