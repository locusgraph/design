"use client";

import {
  Button,
  cn,
  Field,
  FieldDescription,
  FieldLabel,
  Input,
  NativeSelect,
  NativeSelectOption,
  Textarea,
} from "@locusgraph/components";
import * as React from "react";
import { SettingsBlock } from "../setting-rows";
import type { PersonalProfile } from "../settings-data";
import { ProfilePreview } from "./profile-preview";
import { TagField } from "./tag-field";

type ProfileTabProps = {
  profile: PersonalProfile;
  timezones: string[];
  onSave: (profile: PersonalProfile) => void;
};

const bioLimit = 280;

const textFields = [
  { key: "name", label: "Name", autoComplete: "name" },
  { key: "pronouns", label: "Pronouns", placeholder: "Optional" },
  { key: "title", label: "Title" },
  { key: "location", label: "Location" },
] as const;

function ProfileTab({ profile, timezones, onSave }: ProfileTabProps) {
  const [draft, setDraft] = React.useState(profile);
  const dirty = JSON.stringify(draft) !== JSON.stringify(profile);
  const nameMissing = !draft.name.trim();
  const set = <Key extends keyof PersonalProfile>(key: Key, value: PersonalProfile[Key]) =>
    setDraft((current) => ({ ...current, [key]: value }));
  const zones = [...new Set([draft.timezone, ...timezones])];

  return (
    <form
      className="grid gap-10 lg:grid-cols-[1fr_18rem]"
      onSubmit={(event) => {
        event.preventDefault();
        if (!nameMissing) onSave({ ...draft, name: draft.name.trim() });
      }}
    >
      <div className="flex max-w-2xl flex-col gap-9">
        <SettingsBlock title="Who you are">
          <div className="grid gap-5 sm:grid-cols-2">
            {textFields.map((field) => (
              <Field
                key={field.key}
                data-invalid={field.key === "name" && nameMissing ? "" : undefined}
              >
                <FieldLabel htmlFor={`profile-${field.key}`}>{field.label}</FieldLabel>
                <Input
                  id={`profile-${field.key}`}
                  value={draft[field.key]}
                  placeholder={"placeholder" in field ? field.placeholder : undefined}
                  autoComplete={"autoComplete" in field ? field.autoComplete : undefined}
                  aria-invalid={field.key === "name" && nameMissing}
                  onChange={(event) => set(field.key, event.target.value)}
                />
              </Field>
            ))}
            <Field>
              <FieldLabel htmlFor="profile-timezone">Time zone</FieldLabel>
              <NativeSelect
                id="profile-timezone"
                value={draft.timezone}
                onChange={(event) => set("timezone", event.target.value)}
              >
                {zones.map((zone) => (
                  <NativeSelectOption key={zone} value={zone}>
                    {zone}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
              <FieldDescription>Teammates see your local time on your profile.</FieldDescription>
            </Field>
          </div>
        </SettingsBlock>
        <SettingsBlock title="In your words">
          <Field>
            <FieldLabel htmlFor="profile-one-line">One line</FieldLabel>
            <Input
              id="profile-one-line"
              value={draft.oneLine}
              placeholder="What you do, in one sentence"
              onChange={(event) => set("oneLine", event.target.value)}
            />
            <FieldDescription>The tl;dr at the top of your profile.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="profile-bio">Bio</FieldLabel>
            <Textarea
              id="profile-bio"
              rows={4}
              maxLength={bioLimit}
              value={draft.bio}
              onChange={(event) => set("bio", event.target.value)}
            />
            <FieldDescription className="flex justify-between gap-2">
              <span>Shows on your card and when someone hovers your name.</span>
              <span className={cn("tabular-nums", draft.bio.length > bioLimit - 20 && "text-warn")}>
                {draft.bio.length}/{bioLimit}
              </span>
            </FieldDescription>
          </Field>
          <TagField
            id="profile-skills"
            label="Skills"
            value={draft.skills}
            onChange={(skills) => set("skills", skills)}
            placeholder="Add a skill, then Enter"
            description="Your assistant uses these to point people to you."
          />
          <TagField
            id="profile-ask"
            label="Ask me about"
            value={draft.askMeAbout}
            onChange={(topics) => set("askMeAbout", topics)}
            placeholder="A topic you're happy to help with"
          />
        </SettingsBlock>
        <div className="flex items-center gap-3">
          <Button type="submit" disabled={!dirty || nameMissing}>
            Save profile
          </Button>
          {dirty ? (
            <Button type="button" variant="ghost" onClick={() => setDraft(profile)}>
              Discard
            </Button>
          ) : (
            <span className="text-xs text-faint">All changes saved</span>
          )}
        </div>
      </div>
      <aside>
        <ProfilePreview profile={draft} />
      </aside>
    </form>
  );
}

export { ProfileTab, type ProfileTabProps };
