import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@locusgraph/components";
import { formatProp } from "../../../registry/control-values";
import { defineDemo, select, text, toggle } from "../../../registry/define-demo";
import { PillExample, PillPlaceholderExample, PillStatesExample } from "./select/pill-examples";

const sizes = ["default", "sm"] as const;
const positions = ["item-aligned", "popper"] as const;
const variants = ["default", "pill"] as const;

const roles = [
  { value: "owner", label: "Owner" },
  { value: "admin", label: "Admin" },
  { value: "member", label: "Member" },
  { value: "billing", label: "Billing" },
];

function WithField() {
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="invite-role">Role</FieldLabel>
      <Select defaultValue="member">
        <SelectTrigger id="invite-role" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {roles.map((role) => (
            <SelectItem key={role.value} value={role.value}>
              {role.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldDescription>Admins can manage billing and API keys.</FieldDescription>
    </Field>
  );
}

function Groups() {
  return (
    <Select>
      <SelectTrigger className="w-56">
        <SelectValue placeholder="Choose a plan" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Monthly</SelectLabel>
          <SelectItem value="starter-monthly">Starter, $19/mo</SelectItem>
          <SelectItem value="team-monthly">Team, $49/mo</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Annual</SelectLabel>
          <SelectItem value="starter-annual">Starter, $190/yr</SelectItem>
          <SelectItem value="team-annual">Team, $490/yr</SelectItem>
          <SelectItem value="enterprise" disabled>
            Enterprise, contact sales
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

function Invalid() {
  return (
    <Field className="w-56">
      <FieldLabel htmlFor="billing-country">Billing country</FieldLabel>
      <Select>
        <SelectTrigger id="billing-country" className="w-full" aria-invalid="true">
          <SelectValue placeholder="Select a billing country" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="us">United States</SelectItem>
          <SelectItem value="de">Germany</SelectItem>
          <SelectItem value="in">India</SelectItem>
        </SelectContent>
      </Select>
      <FieldError>A billing country is required.</FieldError>
    </Field>
  );
}

export default defineDemo({
  title: "Select",
  description:
    "A button that opens a list of options to pick one from. The list grows out of the trigger with the chosen option sitting where the trigger was, and the rest fade in one after another. The pill variant is for toolbars: sort, filter, view.",
  controls: {
    variant: select(variants),
    size: select(sizes),
    label: text(""),
    position: select(positions),
    placeholder: text("Select a role"),
    disabled: toggle(),
  },
  playground: ({ variant, size, label, position, placeholder, disabled }) => (
    <Select key={variant} variant={variant} disabled={disabled}>
      <SelectTrigger
        size={size}
        label={label || undefined}
        className={variant === "pill" ? undefined : "w-48"}
        aria-label="Role"
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent position={position}>
        {roles.map((role) => (
          <SelectItem key={role.value} value={role.value}>
            {role.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
  code: ({ variant, size, label, position, placeholder, disabled }) =>
    `<Select${formatProp("variant", variant, "default")}${formatProp("disabled", disabled, false)}>\n  <SelectTrigger${formatProp("size", size, "default")}${label ? ` label="${label}"` : ""}${variant === "pill" ? "" : ` className="w-48"`} aria-label="Role">\n    <SelectValue placeholder="${placeholder}" />\n  </SelectTrigger>\n  <SelectContent${formatProp("position", position, "item-aligned")}>\n    <SelectItem value="owner">Owner</SelectItem>\n    <SelectItem value="admin">Admin</SelectItem>\n    <SelectItem value="member">Member</SelectItem>\n    <SelectItem value="billing">Billing</SelectItem>\n  </SelectContent>\n</Select>`,
  props: [
    { name: "value / onValueChange", type: "controlled selected value" },
    { name: "defaultValue", type: "string" },
    { name: "disabled", type: "boolean", defaultValue: "false" },
    { name: "variant", type: "default | pill", defaultValue: "default" },
    { name: "SelectTrigger.size", type: "default | sm", defaultValue: "default" },
    { name: "SelectTrigger.label", type: "ReactNode" },
    {
      name: "SelectContent.position",
      type: "item-aligned | popper",
      defaultValue: "item-aligned",
    },
    { name: "SelectItem.disabled", type: "boolean", defaultValue: "false" },
  ],
  examples: {
    Pill: {
      description:
        "A toolbar pill with a muted label before the value. It opens into the list; the label blurs away and the chosen option stays under the pointer.",
      component: PillExample,
      code: `<Select variant="pill" defaultValue="Newest">\n  <SelectTrigger label="Sort" aria-label="Sort">\n    <SelectValue />\n  </SelectTrigger>\n  <SelectContent>\n    <SelectItem value="Newest">Newest</SelectItem>\n    <SelectItem value="Most used">Most used</SelectItem>\n  </SelectContent>\n</Select>`,
    },
    PillStates: {
      description: "Default, small, invalid and disabled.",
      component: PillStatesExample,
      code: `<Select variant="pill" defaultValue="Newest">\n  <SelectTrigger label="Sort">\n    <SelectValue />\n  </SelectTrigger>\n  <SelectContent>{items}</SelectContent>\n</Select>\n\n<SelectTrigger label="Sort" size="sm" />\n<SelectTrigger label="Sort" aria-invalid />\n<Select variant="pill" disabled>...</Select>`,
    },
    PillPlaceholder: {
      description: "With nothing chosen the pill shows its placeholder in the muted colour.",
      component: PillPlaceholderExample,
      code: `<Select variant="pill">\n  <SelectTrigger aria-label="Region">\n    <SelectValue placeholder="Pick a region" />\n  </SelectTrigger>\n  <SelectContent>\n    <SelectItem value="us">United States</SelectItem>\n    <SelectItem value="eu">Europe</SelectItem>\n  </SelectContent>\n</Select>`,
    },
    WithField: {
      description: "Field adds a label and a description tied to the trigger.",
      component: WithField,
    },
    Groups: {
      description: "Labels and a separator group the options, and one is disabled.",
      component: Groups,
    },
    Invalid: {
      description: "`aria-invalid` on the trigger marks a required choice that is missing.",
      component: Invalid,
    },
  },
  composition: {
    name: "Select",
    children: [
      { name: "SelectTrigger", children: [{ name: "SelectValue" }] },
      {
        name: "SelectContent",
        children: [
          {
            name: "SelectGroup",
            children: [{ name: "SelectLabel" }, { name: "SelectItem" }],
          },
          { name: "SelectSeparator" },
        ],
      },
    ],
  },
});
