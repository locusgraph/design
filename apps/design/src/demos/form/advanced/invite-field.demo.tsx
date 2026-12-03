import { InviteField } from "@locusgraph/components";
import { defineDemo, text, toggle } from "../../../registry/define-demo";
import {
  CrowdedInvite,
  DisabledInvite,
  EmptyInvite,
  TeamInvite,
} from "./invite-field/invite-examples";

const people = [
  { id: "ava", name: "Ava Chen" },
  { id: "marco", name: "Marco Rossi" },
  { id: "lena", name: "Lena Park" },
];

export default defineDemo({
  title: "Invite Field",
  isNew: true,
  description:
    "The people already here, and a key to invite one more. The key opens into an email field while the faces tuck closer; Send wakes up once the address is valid, says Sent, then folds back as the new face joins the front.",
  controls: { label: text("Invite"), disabled: toggle(false) },
  playground: ({ label, disabled }) => (
    <InviteField people={people} label={label} disabled={disabled} />
  ),
  code: ({ label, disabled }) =>
    `<InviteField\n  people={people}${label === "Invite" ? "" : `\n  label="${label}"`}${disabled ? "\n  disabled" : ""}\n  onInvite={(email) => invite(email)}\n/>`,
  props: [
    {
      name: "people",
      type: "{ id: string; name: string; initials?: string }[]",
      defaultValue: "[]",
    },
    { name: "onInvite", type: "(email: string) => void | Promise<void>" },
    { name: "label", type: "string", defaultValue: '"Invite"' },
    { name: "placeholder", type: "string", defaultValue: '"Invite by email"' },
    { name: "maxAvatars", type: "number", defaultValue: "4" },
    { name: "disabled", type: "boolean", defaultValue: "false" },
  ],
  examples: {
    Team: {
      description:
        "Invite someone: the new face joins the front of the stack. Enter sends, Escape closes, and a bad address nudges the field instead of sending.",
      component: TeamInvite,
      code: `const [people, setPeople] = useState(team);\n\n<InviteField\n  people={people}\n  onInvite={(email) => setPeople((current) => [{ id: email, name: email }, ...current])}\n/>`,
    },
    Empty: {
      description: "With nobody yet, the key stands alone and can say more.",
      component: EmptyInvite,
      code: `<InviteField people={[]} label="Invite your first teammate" onInvite={invite} />`,
    },
    Crowded: {
      description: "maxAvatars caps the stack; the list keeps everyone's name for screen readers.",
      component: CrowdedInvite,
      code: `<InviteField people={everyone} maxAvatars={3} />`,
    },
    Disabled: {
      description: "Disabled keeps the faces and stops the key.",
      component: DisabledInvite,
      code: `<InviteField people={team} disabled />`,
    },
  },
});
