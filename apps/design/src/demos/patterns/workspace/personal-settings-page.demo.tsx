import { PersonalSettingsPage } from "../../../patterns/workspace/personal-settings-page";
import source from "../../../patterns/workspace/personal-settings-page.tsx?raw";
import { defineDemo, select } from "../../../registry/define-demo";
import { PatternRules } from "../pages/pattern-rules";

const sections = ["profile", "connectors", "groups", "notifications", "privacy"] as const;

const rules = [
  "Personal settings are tabs on one page: Profile, Connectors, Groups, Notifications and Privacy.",
  "Toggles apply at once; only the profile form waits for Save, enabled after a change.",
  "Every switch row pairs a label with one muted line that says what it does.",
  "A preview card shows how others see you and updates as you type.",
  "Needs you stays on, shown as a disabled switch, so nothing that blocks someone stalls.",
  "Connections say what they read, and that teammates and admins can't see it.",
];

function Rules() {
  return <PatternRules rules={rules} />;
}

function Notifications() {
  return (
    <div className="w-[56rem] max-w-full">
      <PersonalSettingsPage defaultSection="notifications" />
    </div>
  );
}

export default defineDemo({
  title: "Personal Settings Page",
  isNew: true,
  description:
    "A person's own settings, next to the workspace Settings Page: profile with a live preview card, connected tools, groups, notification preferences and privacy. Copy it for any per-person settings screen.",
  controls: { section: select(sections) },
  expectedPreviewHeight: 900,
  playground: ({ section }) => (
    <div className="w-[56rem] max-w-full">
      <PersonalSettingsPage key={section} defaultSection={section} />
    </div>
  ),
  code: () => source,
  props: [
    { name: "workspaceName", type: "string", defaultValue: '"Phel Studio"' },
    { name: "profile", type: "PersonalProfile", defaultValue: "sampleProfile" },
    { name: "connectors", type: "Connector[]", defaultValue: "sampleConnectors" },
    { name: "connected", type: "string[]", defaultValue: "sampleConnected" },
    { name: "groups", type: "PersonalGroup[]", defaultValue: "sampleGroups" },
    {
      name: "defaultSection",
      type: "profile | connectors | groups | notifications | privacy",
      defaultValue: "profile",
    },
    { name: "onSaveProfile", type: "(profile: PersonalProfile) => void" },
    { name: "onConnectorChange", type: "(connector: Connector, connect: boolean) => void" },
  ],
  examples: {
    Rules: { description: "The rules this pattern follows.", component: Rules },
    Notifications: {
      description:
        "What reaches you: inbox switches, summaries with a digest time and quiet hours.",
      component: Notifications,
    },
  },
});
