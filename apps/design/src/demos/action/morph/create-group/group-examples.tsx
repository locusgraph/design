import { CreateGroup, type GroupPerson, type NewGroup } from "@locusgraph/components";
import { useState } from "react";

export const crew: GroupPerson[] = [
  { id: "ines", name: "Ines Moreau", team: "Design" },
  { id: "tariq", name: "Tariq Bello", team: "Platform" },
  { id: "yuki", name: "Yuki Tanaka", team: "Research" },
  { id: "oren", name: "Oren Falk", team: "Growth" },
  { id: "priya", name: "Priya Nair", team: "Support" },
];

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function Created() {
  const [groups, setGroups] = useState<NewGroup[]>([]);
  return (
    <div className="flex min-h-[25rem] flex-col items-center justify-center gap-3">
      <CreateGroup
        people={crew}
        onCreate={async (group) => {
          await wait(900);
          setGroups((list) => [group, ...list]);
        }}
      />
      <p className="text-sm text-muted-foreground">
        {groups[0]
          ? `${groups[0].name}, ${groups[0].members.length === 1 ? "1 person" : `${groups[0].members.length} people`}, ${groups[0].color.name}`
          : "No groups yet"}
      </p>
    </div>
  );
}

export function States() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <CreateGroup people={crew} />
      <CreateGroup people={crew.slice(0, 4)} defaultStep="people" />
      <CreateGroup
        people={crew.slice(0, 4)}
        defaultStep="people"
        defaultMembers={["ines", "yuki"]}
      />
      <CreateGroup
        people={crew}
        defaultStep="name"
        defaultMembers={["ines", "tariq", "yuki", "oren"]}
      />
    </div>
  );
}

export function Disabled() {
  return <CreateGroup people={crew} disabled />;
}
