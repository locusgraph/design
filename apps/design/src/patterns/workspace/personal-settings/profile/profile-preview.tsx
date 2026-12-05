import { Avatar, AvatarFallback } from "@locusgraph/components";
import type { PersonalProfile } from "../settings-data";

function initialsOf(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "?"
  );
}

function ProfilePreview({ profile }: { profile: PersonalProfile }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-semibold">How others see you</h2>
      <div className="flex flex-col gap-2 bg-card p-4 ring-1 ring-border">
        <span className="flex items-center gap-2.5">
          <Avatar className="size-8">
            <AvatarFallback className="text-xs">{initialsOf(profile.name)}</AvatarFallback>
          </Avatar>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-medium">
              {profile.name || "Your name"}
              {profile.pronouns ? (
                <span className="ml-1 font-normal text-faint">({profile.pronouns})</span>
              ) : null}
            </span>
            <span className="truncate text-xs text-muted-foreground">
              {[profile.title, profile.location].filter(Boolean).join(" · ")}
            </span>
          </span>
        </span>
        {profile.oneLine ? (
          <span className="text-sm leading-relaxed text-pretty">{profile.oneLine}</span>
        ) : null}
        {profile.askMeAbout.length ? (
          <span className="text-xs text-muted-foreground">
            Ask me about {profile.askMeAbout.join(", ").toLowerCase()}
          </span>
        ) : null}
      </div>
      <p className="text-xs text-pretty text-faint">
        The preview updates as you type. Saving changes it for everyone.
      </p>
    </div>
  );
}

export { initialsOf, ProfilePreview };
