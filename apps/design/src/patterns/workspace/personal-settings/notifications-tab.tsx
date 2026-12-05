import {
  Field,
  FieldDescription,
  FieldLabel,
  NativeSelect,
  NativeSelectOption,
} from "@locusgraph/components";
import { SettingsBlock, SwitchRow } from "./setting-rows";
import type { NotificationPreferences } from "./settings-data";

type NotificationsTabProps = {
  value: NotificationPreferences;
  onChange: (value: NotificationPreferences) => void;
};

const digestTimes = ["07:30", "08:30", "09:30"];

const quietHourOptions = [
  { value: "off", label: "Never" },
  { value: "20-08", label: "8 pm to 8 am" },
  { value: "21-08", label: "9 pm to 8 am" },
  { value: "22-07", label: "10 pm to 7 am" },
];

function NotificationsTab({ value, onChange }: NotificationsTabProps) {
  const set = <Key extends keyof NotificationPreferences>(
    key: Key,
    next: NotificationPreferences[Key]
  ) => onChange({ ...value, [key]: next });

  return (
    <div className="flex max-w-2xl flex-col gap-10">
      <SettingsBlock title="In your inbox">
        <ul className="flex flex-col">
          <SwitchRow
            id="notify-needs"
            label="Needs you"
            description="Approvals, reviews and asks waiting on you. Always on, so nothing stalls."
            checked
            disabled
          />
          <SwitchRow
            id="notify-mentions"
            label="Mentions"
            description="When someone @mentions you in a task, page or comment."
            checked={value.mentions}
            onCheckedChange={(checked) => set("mentions", checked)}
          />
          <SwitchRow
            id="notify-updates"
            label="Updates on your work"
            description="Comments, reactions and status changes on tasks you own."
            checked={value.updates}
            onCheckedChange={(checked) => set("updates", checked)}
          />
          <SwitchRow
            id="notify-wins"
            label="Team wins"
            description="Shipped work, finished milestones and new playbooks."
            checked={value.wins}
            onCheckedChange={(checked) => set("wins", checked)}
          />
        </ul>
      </SettingsBlock>
      <SettingsBlock title="Summaries">
        <ul className="flex flex-col">
          <SwitchRow
            id="notify-digest"
            label="Morning digest"
            description="What's due, what moved overnight, who's waiting on you."
            checked={value.digest}
            onCheckedChange={(checked) => set("digest", checked)}
          >
            <NativeSelect
              size="sm"
              aria-label="Digest time"
              value={value.digestAt}
              disabled={!value.digest}
              onChange={(event) => set("digestAt", event.target.value)}
            >
              {digestTimes.map((time) => (
                <NativeSelectOption key={time} value={time}>
                  {time}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </SwitchRow>
          <SwitchRow
            id="notify-weekly"
            label="Your week, on Friday"
            description="Focus time, what you shipped and what's next."
            checked={value.weekly}
            onCheckedChange={(checked) => set("weekly", checked)}
          />
        </ul>
      </SettingsBlock>
      <SettingsBlock title="Quiet hours">
        <Field className="max-w-xs">
          <FieldLabel htmlFor="notify-quiet">Hold everything but Needs you</FieldLabel>
          <NativeSelect
            id="notify-quiet"
            value={value.quietHours}
            onChange={(event) => set("quietHours", event.target.value)}
          >
            {quietHourOptions.map((option) => (
              <NativeSelectOption key={option.value} value={option.value}>
                {option.label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <FieldDescription>
            In your time zone. Held notifications arrive in the morning digest.
          </FieldDescription>
        </Field>
      </SettingsBlock>
    </div>
  );
}

export { NotificationsTab, type NotificationsTabProps };
