import { CreateGroup } from "@locusgraph/components";
import { defineDemo, select, text } from "../../../registry/define-demo";
import { Created, crew, Disabled, States } from "./create-group/group-examples";

const steps = ["closed", "people", "name"] as const;

export default defineDemo({
  title: "Create Group",
  isNew: true,
  description:
    "A key that unfolds into a two step flow. The tray grows from the key; pick people and each face flies from its row into the header. Next swaps the list for a name and a colour, Back slides home, and Create shows its progress, answers with a check and folds back. Removing someone sends their face back to their row.",
  controls: { step: select(steps), label: text("New group") },
  playground: ({ step, label }) => (
    <div className="flex min-h-[25rem] items-center justify-center">
      <CreateGroup key={step} people={crew} label={label} defaultStep={step} />
    </div>
  ),
  code: ({ step, label }) =>
    `<CreateGroup\n  people={people}${label === "New group" ? "" : `\n  label="${label}"`}${step === "closed" ? "" : `\n  defaultStep="${step}"`}\n  onCreate={async ({ name, members, color }) => save(name, members, color)}\n/>`,
  props: [
    { name: "people", type: "{ id, name, team?, initials? }[]" },
    { name: "onCreate", type: "({ name, members, color }) => void | Promise<void>" },
    { name: "onMembersChange", type: "(members: GroupPerson[]) => void" },
    { name: "onCancel", type: "() => void" },
    { name: "colors", type: "{ name, value }[]", defaultValue: "groupColors" },
    { name: "label", type: "string", defaultValue: '"New group"' },
    { name: "placeholder", type: "string", defaultValue: '"Group name"' },
    { name: "defaultStep", type: '"closed" | "people" | "name"', defaultValue: '"closed"' },
    { name: "defaultMembers", type: "string[]", defaultValue: "[]" },
    { name: "disabled", type: "boolean", defaultValue: "false" },
  ],
  examples: {
    Created: {
      description:
        "The whole flow. onCreate waits a moment, so you see Creating with its spinner before the header answers with a check and the tray folds back to the key.",
      component: Created,
      code: `<CreateGroup\n  people={people}\n  onCreate={async (group) => {\n    await api.groups.create(group);\n  }}\n/>`,
    },
    States: {
      description:
        "Closed, picking with no one yet (Next waits), two picked with their faces in the header, and naming with four people and a colour.",
      component: States,
      code: `<CreateGroup people={people} />\n<CreateGroup people={people} defaultStep="people" />\n<CreateGroup people={people} defaultStep="people" defaultMembers={["ines", "yuki"]} />\n<CreateGroup people={people} defaultStep="name" defaultMembers={["ines", "tariq", "yuki", "oren"]} />`,
    },
    Disabled: {
      description: "Not available yet: the key stays closed.",
      component: Disabled,
      code: `<CreateGroup people={people} disabled />`,
    },
  },
});
