import { QuantityStepper } from "@locusgraph/components";
import { formatProp } from "../../registry/control-values";
import { defineDemo, select } from "../../registry/define-demo";
import {
  NestedExample,
  PeriodGroup,
  SeatStepperExample,
  SplitButtonExample,
  WithInputExample,
} from "./button-group/group-examples";
import { PagerExample } from "./button-group/pager-example";

function QuantityExample() {
  return <QuantityStepper price={24} />;
}

const orientations = ["horizontal", "vertical"] as const;

const splitButtonCode = `<ButtonGroup>
  <Button>Upgrade plan</Button>
  <ButtonGroupSeparator />
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button size="icon" aria-label="More plans">
        <CaretDownIcon weight="bold" aria-hidden data-icon-motion="disclose" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">…</DropdownMenuContent>
  </DropdownMenu>
</ButtonGroup>`;

const seatStepperCode = `<ButtonGroup aria-label="Seats">
  <Button variant="outline" size="icon" aria-label="Remove seat" onClick={removeSeat}>
    <MinusIcon weight="bold" aria-hidden />
  </Button>
  <ButtonGroupText aria-live="polite">{seats} seats</ButtonGroupText>
  <Button variant="outline" size="icon" aria-label="Add seat" onClick={addSeat}>
    <PlusIcon weight="bold" aria-hidden />
  </Button>
</ButtonGroup>`;

const withInputCode = `<ButtonGroup className="w-80">
  <Input readOnly value={key} aria-label="API key" />
  <Button variant="outline" size="icon" aria-label="Copy key" onClick={copy}>
    <CopyIcon weight="bold" aria-hidden />
  </Button>
  <Button variant="outline" size="icon" aria-label="Rotate key" onClick={rotate}>
    <ArrowsClockwiseIcon weight="bold" aria-hidden data-icon-motion="turn" />
  </Button>
</ButtonGroup>`;

const nestedCode = `<ButtonGroup>
  <ButtonGroup>
    <Button variant="outline">Invoices</Button>
    <Button variant="outline">Usage</Button>
  </ButtonGroup>
  <ButtonGroup>
    <Button variant="outline">
      <DownloadSimpleIcon weight="bold" aria-hidden data-icon-motion="lean-down" />
      Export
    </Button>
  </ButtonGroup>
</ButtonGroup>`;

const pagerCode = `<ButtonGroup aria-label="Invoice pages">
  <Button variant="outline" size="icon" aria-label="Previous page">
    <CaretLeftIcon weight="bold" aria-hidden data-icon-motion="lean-left" />
  </Button>
  <ButtonGroupText>
    <span aria-live="polite">Page {page} of 8</span>
  </ButtonGroupText>
  <Button variant="outline" size="icon" aria-label="Next page">
    <CaretRightIcon weight="bold" aria-hidden data-icon-motion="lean-right" />
  </Button>
</ButtonGroup>`;

export default defineDemo({
  title: "Button Group",
  isNew: true,
  description:
    "Joins related buttons into one control. Use it for split buttons, steppers and toolbars that act on the same thing. Only the segment you use moves; its icon acts out what it does.",
  controls: { orientation: select(orientations) },
  playground: ({ orientation }) => <PeriodGroup orientation={orientation} />,
  code: ({ orientation }) =>
    `<ButtonGroup${formatProp("orientation", orientation, "horizontal")} aria-label="Billing period">\n  <Button variant="outline" aria-pressed>Monthly</Button>\n  <Button variant="outline" aria-pressed={false}>Quarterly</Button>\n  <Button variant="outline" aria-pressed={false}>Yearly</Button>\n</ButtonGroup>`,
  props: [
    { name: "orientation", type: orientations.join(" | "), defaultValue: "horizontal" },
    { name: "ButtonGroupText.asChild", type: "boolean", defaultValue: "false" },
    {
      name: "ButtonGroupSeparator.orientation",
      type: "horizontal | vertical",
      defaultValue: "vertical",
    },
    {
      name: "data-icon-motion (on an icon)",
      type: "disclose | turn | lean-left | lean-right | lean-up | lean-down",
    },
    { name: "...props", type: 'ComponentProps<"div">' },
  ],
  examples: {
    SplitButton: {
      description:
        "A main action with a menu beside it. The chevron dips on hover and turns over while the menu is open.",
      component: SplitButtonExample,
      code: splitButtonCode,
    },
    SeatStepper: {
      description:
        "Text between two buttons makes a stepper. The count rolls up or down with each step, and the ends disable.",
      component: SeatStepperExample,
      code: seatStepperCode,
    },
    WithInput: {
      description:
        "An input joined with the actions that work on it. Copy swaps to a check; rotate turns on hover, spins once while the key rotates, then the new key appears.",
      component: WithInputExample,
      code: withInputCode,
    },
    Nested: {
      description:
        "Nested groups keep a gap between each cluster. Export's arrow leans down on hover, then swaps to a check.",
      component: NestedExample,
      code: nestedCode,
    },
    Pager: {
      description:
        "Arrows lean the way they go. The page number rolls in from that side, and a hairline along the bottom fills to show how far through you are. The ends disable instead of wrapping.",
      component: PagerExample,
      code: pagerCode,
    },
    QuantityStepper: {
      description:
        "A button that opens into a group: Add to bag becomes remove, count, add and checkout. It has its own page with every state.",
      component: QuantityExample,
      code: "<QuantityStepper price={24} />",
    },
  },
  composition: {
    name: "ButtonGroup",
    children: [
      { name: "Button" },
      { name: "ButtonGroupSeparator" },
      { name: "ButtonGroupText" },
      { name: "Button" },
    ],
  },
});
