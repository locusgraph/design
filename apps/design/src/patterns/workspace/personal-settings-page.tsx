"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@locusgraph/components";
import * as React from "react";
import { ConnectorsTab } from "./personal-settings/connections/connectors-tab";
import { GroupsTab } from "./personal-settings/connections/groups-tab";
import { NotificationsTab } from "./personal-settings/notifications-tab";
import { PrivacyTab } from "./personal-settings/privacy-tab";
import { ProfileTab } from "./personal-settings/profile/profile-tab";
import {
  type Connector,
  type GroupAlerts,
  type PersonalGroup,
  type PersonalProfile,
  sampleConnected,
  sampleConnectors,
  sampleGroups,
  sampleNotificationPreferences,
  samplePrivacy,
  sampleProfile,
  sampleTimezones,
} from "./personal-settings/settings-data";

const sections = [
  { value: "profile", label: "Profile" },
  { value: "connectors", label: "Connectors" },
  { value: "groups", label: "Groups" },
  { value: "notifications", label: "Notifications" },
  { value: "privacy", label: "Privacy & data" },
] as const;

export type PersonalSettingsSection = (typeof sections)[number]["value"];

export type PersonalSettingsPageProps = {
  workspaceName?: string;
  profile?: PersonalProfile;
  connectors?: Connector[];
  connected?: string[];
  groups?: PersonalGroup[];
  defaultSection?: PersonalSettingsSection;
  onSaveProfile?: (profile: PersonalProfile) => void;
  onConnectorChange?: (connector: Connector, connect: boolean) => void;
};

function ignore() {}

export function PersonalSettingsPage({
  workspaceName = "Phel Studio",
  profile: initialProfile = sampleProfile,
  connectors = sampleConnectors,
  connected: initialConnected = sampleConnected,
  groups: initialGroups = sampleGroups,
  defaultSection = "profile",
  onSaveProfile = ignore,
  onConnectorChange = ignore,
}: PersonalSettingsPageProps) {
  const [profile, setProfile] = React.useState(initialProfile);
  const [connected, setConnected] = React.useState(initialConnected);
  const [groups, setGroups] = React.useState(initialGroups);
  const [alerts, setAlerts] = React.useState<Record<string, GroupAlerts>>({});
  const [notifications, setNotifications] = React.useState(sampleNotificationPreferences);
  const [privacy, setPrivacy] = React.useState(samplePrivacy);
  const saveProfile = (next: PersonalProfile) => {
    setProfile(next);
    onSaveProfile(next);
  };
  const toggleConnector = (connector: Connector, connect: boolean) => {
    setConnected((current) =>
      connect ? [...current, connector.id] : current.filter((id) => id !== connector.id)
    );
    onConnectorChange(connector, connect);
  };
  const changeMembership = (group: PersonalGroup, join: boolean) =>
    setGroups((current) =>
      current.map((entry) => (entry.id === group.id ? { ...entry, joined: join } : entry))
    );

  return (
    <div className="flex w-full flex-col gap-6 bg-background">
      <header className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold tracking-[-0.02em]">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Your profile, your tools and what reaches you. Workspace settings live with your admin.
        </p>
      </header>
      <Tabs defaultValue={defaultSection} className="gap-8">
        <TabsList
          variant="line"
          aria-label="Settings sections"
          className="max-w-full overflow-x-auto"
        >
          {sections.map((section) => (
            <TabsTrigger key={section.value} value={section.value} className="flex-none">
              {section.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="profile">
          <ProfileTab profile={profile} timezones={sampleTimezones} onSave={saveProfile} />
        </TabsContent>
        <TabsContent value="connectors">
          <ConnectorsTab
            connectors={connectors}
            connected={connected}
            agentEndpoint="https://phel.example.com/mcp"
            onToggle={toggleConnector}
          />
        </TabsContent>
        <TabsContent value="groups">
          <GroupsTab
            groups={groups}
            alerts={alerts}
            onAlertsChange={(group, level) =>
              setAlerts((current) => ({ ...current, [group.id]: level }))
            }
            onMembershipChange={changeMembership}
          />
        </TabsContent>
        <TabsContent value="notifications">
          <NotificationsTab value={notifications} onChange={setNotifications} />
        </TabsContent>
        <TabsContent value="privacy">
          <PrivacyTab value={privacy} workspaceName={workspaceName} onChange={setPrivacy} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
