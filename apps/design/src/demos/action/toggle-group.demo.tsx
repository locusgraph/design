import { ToggleGroup, ToggleGroupItem } from "@locusgraph/components";
import {
  TextB as BoldIcon,
  TextItalic as ItalicIcon,
  TextUnderline as UnderlineIcon,
} from "@phosphor-icons/react/ssr";
import { formatProp } from "../../registry/control-values";
import { defineDemo, select, toggle } from "../../registry/define-demo";

const variants = ["default", "outline"] as const;
const sizes = ["default", "sm", "lg"] as const;

function BillingPeriod() {
  return (
    <ToggleGroup type="single" variant="outline" defaultValue="monthly" aria-label="Billing period">
      <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
      <ToggleGroupItem value="yearly">Yearly</ToggleGroupItem>
    </ToggleGroup>
  );
}

function Multiple() {
  return (
    <ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]} aria-label="Text style">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon weight="bold" aria-hidden />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon weight="bold" aria-hidden />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <UnderlineIcon weight="bold" aria-hidden />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

function Spaced() {
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      spacing={2}
      defaultValue="30d"
      aria-label="Date range"
    >
      <ToggleGroupItem value="7d">7 days</ToggleGroupItem>
      <ToggleGroupItem value="30d">30 days</ToggleGroupItem>
      <ToggleGroupItem value="90d">90 days</ToggleGroupItem>
    </ToggleGroup>
  );
}

function Disabled() {
  return (
    <ToggleGroup type="single" defaultValue="all" disabled aria-label="Invoice status">
      <ToggleGroupItem value="all">All</ToggleGroupItem>
      <ToggleGroupItem value="paid">Paid</ToggleGroupItem>
      <ToggleGroupItem value="open">Open</ToggleGroupItem>
    </ToggleGroup>
  );
}

export default defineDemo({
  title: "Toggle Group",
  description:
    "A set of toggles that share state. Single mode is a segmented pill: pick one option, like a billing period, and the fill slides to it. Multiple mode joins independent flags with hairline rules, each filling on its own.",
  controls: {
    type: select(["single", "multiple"]),
    variant: select(variants, "outline"),
    size: select(sizes),
    disabled: toggle(),
  },
  playground: ({ type, variant, size, disabled }) =>
    type === "single" ? (
      <ToggleGroup
        key="single"
        type="single"
        variant={variant}
        size={size}
        disabled={disabled}
        defaultValue="30d"
        aria-label="Date range"
      >
        <ToggleGroupItem value="7d">7 days</ToggleGroupItem>
        <ToggleGroupItem value="30d">30 days</ToggleGroupItem>
        <ToggleGroupItem value="90d">90 days</ToggleGroupItem>
      </ToggleGroup>
    ) : (
      <ToggleGroup
        key="multiple"
        type="multiple"
        variant={variant}
        size={size}
        disabled={disabled}
        defaultValue={["30d"]}
        aria-label="Date range"
      >
        <ToggleGroupItem value="7d">7 days</ToggleGroupItem>
        <ToggleGroupItem value="30d">30 days</ToggleGroupItem>
        <ToggleGroupItem value="90d">90 days</ToggleGroupItem>
      </ToggleGroup>
    ),
  code: ({ type, variant, size, disabled }) =>
    `<ToggleGroup type="${type}"${formatProp("variant", variant, "default")}${formatProp("size", size, "default")}${formatProp("disabled", disabled, false)} aria-label="Date range">\n  <ToggleGroupItem value="7d">7 days</ToggleGroupItem>\n  <ToggleGroupItem value="30d">30 days</ToggleGroupItem>\n  <ToggleGroupItem value="90d">90 days</ToggleGroupItem>\n</ToggleGroup>`,
  props: [
    { name: "type", type: "single | multiple" },
    { name: "variant", type: variants.join(" | "), defaultValue: "default" },
    { name: "size", type: sizes.join(" | "), defaultValue: "default" },
    { name: "spacing", type: "number", defaultValue: "0" },
    { name: "defaultValue", type: "string | string[]" },
    { name: "value / onValueChange", type: "controlled pressed items" },
    { name: "disabled", type: "boolean", defaultValue: "false" },
  ],
  examples: {
    BillingPeriod: {
      description:
        "Pick one billing period for a plan price. The fill slides to the choice on the in-out curve in 240 ms; with reduced motion it moves at once.",
      component: BillingPeriod,
    },
    Multiple: {
      description:
        "Each item turns on and off on its own. Joined items tint when pressed instead of shrinking.",
      component: Multiple,
    },
    Spaced: {
      description: "Spacing separates the items instead of joining them.",
      component: Spaced,
    },
    Disabled: { description: "A disabled group cannot change.", component: Disabled },
  },
  composition: {
    name: "ToggleGroup",
    children: [{ name: "ToggleGroupItem" }, { name: "ToggleGroupItem" }],
  },
});
