import {
  Avatar,
  AvatarFallback,
  Button,
  NativeSelect,
  NativeSelectOption,
} from "@locusgraph/components";
import { rowHover, SettingsBlock } from "../setting-rows";
import type { GroupAlerts, PersonalGroup } from "../settings-data";

type GroupsTabProps = {
  groups: PersonalGroup[];
  alerts: Record<string, GroupAlerts>;
  onAlertsChange: (group: PersonalGroup, alerts: GroupAlerts) => void;
  onMembershipChange: (group: PersonalGroup, join: boolean) => void;
};

function Members({ names }: { names: string[] }) {
  return (
    <div className="flex -space-x-1.5">
      {names.slice(0, 4).map((name) => (
        <Avatar key={name} className="size-6 ring-2 ring-background" title={name}>
          <AvatarFallback className="text-2xs">{name[0]}</AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}

function isGroupAlerts(value: string): value is GroupAlerts {
  return value === "all" || value === "mentions" || value === "off";
}

function GroupText({ group }: { group: PersonalGroup }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
      <span className="text-sm font-medium">
        {group.name}
        {group.team ? <span className="ml-1.5 text-xs font-normal text-faint">Team</span> : null}
      </span>
      <span className="text-xs text-pretty text-muted-foreground">{group.about}</span>
    </div>
  );
}

function GroupsTab({ groups, alerts, onAlertsChange, onMembershipChange }: GroupsTabProps) {
  const mine = groups.filter((group) => group.joined);
  const others = groups.filter((group) => !group.joined);
  const rowClassName = `${rowHover} flex flex-wrap items-center gap-x-4 gap-y-2 py-3`;

  return (
    <div className="flex max-w-3xl flex-col gap-10">
      <SettingsBlock title="Your groups" count={mine.length}>
        <ul className="flex flex-col">
          {mine.map((group) => (
            <li key={group.id} className={rowClassName}>
              <GroupText group={group} />
              <Members names={group.members} />
              <NativeSelect
                size="sm"
                aria-label={`Alerts from ${group.name}`}
                value={alerts[group.id] ?? (group.team ? "all" : "mentions")}
                onChange={(event) =>
                  isGroupAlerts(event.target.value) && onAlertsChange(group, event.target.value)
                }
              >
                <NativeSelectOption value="all">Everything</NativeSelectOption>
                <NativeSelectOption value="mentions">Mentions only</NativeSelectOption>
                <NativeSelectOption value="off">Nothing</NativeSelectOption>
              </NativeSelect>
              {group.team ? (
                <span aria-hidden className="w-15" />
              ) : (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="w-15"
                  onClick={() => onMembershipChange(group, false)}
                >
                  Leave
                </Button>
              )}
            </li>
          ))}
        </ul>
      </SettingsBlock>
      {others.length > 0 ? (
        <SettingsBlock title="Groups you could join" count={others.length}>
          <ul className="flex flex-col">
            {others.map((group) => (
              <li key={group.id} className={rowClassName}>
                <GroupText group={group} />
                <Members names={group.members} />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onMembershipChange(group, true)}
                >
                  Join
                </Button>
              </li>
            ))}
          </ul>
        </SettingsBlock>
      ) : null}
    </div>
  );
}

export { GroupsTab, type GroupsTabProps };
