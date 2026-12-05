import { Button } from "@locusgraph/components";
import { SettingsBlock, SwitchRow } from "./setting-rows";
import type { PrivacyPreferences } from "./settings-data";

type PrivacyTabProps = {
  value: PrivacyPreferences;
  workspaceName: string;
  onChange: (value: PrivacyPreferences) => void;
  onForget?: () => void;
  onDownload?: () => void;
};

function PrivacyTab({ value, workspaceName, onChange, onForget, onDownload }: PrivacyTabProps) {
  const set = <Key extends keyof PrivacyPreferences>(key: Key, next: boolean) =>
    onChange({ ...value, [key]: next });

  return (
    <div className="flex max-w-2xl flex-col gap-10">
      <SettingsBlock title="What the team sees">
        <ul className="flex flex-col">
          <SwitchRow
            id="privacy-now"
            label="Show what I'm working on"
            description="The “now” line and live dot under your picture on teammates' Home."
            checked={value.showNow}
            onCheckedChange={(checked) => set("showNow", checked)}
          />
          <SwitchRow
            id="privacy-week"
            label="Share my week timeline"
            description="Focus sessions on your full profile. Leads always see totals, never details."
            checked={value.shareWeek}
            onCheckedChange={(checked) => set("shareWeek", checked)}
          />
        </ul>
      </SettingsBlock>
      <SettingsBlock title="Your assistant">
        <ul className="flex flex-col">
          <SwitchRow
            id="privacy-remember"
            label="Let it remember"
            description="It keeps your goals and past chats to help you better. Only you can read them; admins can't."
            checked={value.remember}
            onCheckedChange={(checked) => set("remember", checked)}
          />
        </ul>
        <div>
          <Button type="button" variant="outline" size="sm" onClick={onForget}>
            Clear what it remembers
          </Button>
        </div>
      </SettingsBlock>
      <SettingsBlock title="Your data">
        <p className="max-w-[60ch] text-sm leading-relaxed text-pretty text-muted-foreground">
          Download everything {workspaceName} holds about you: your profile, your tasks and your
          posts. It's yours to take anywhere.
        </p>
        <div>
          <Button type="button" variant="outline" size="sm" onClick={onDownload}>
            Download my data
          </Button>
        </div>
        <p className="text-xs text-faint">To leave {workspaceName}, ask your admin.</p>
      </SettingsBlock>
    </div>
  );
}

export { PrivacyTab, type PrivacyTabProps };
