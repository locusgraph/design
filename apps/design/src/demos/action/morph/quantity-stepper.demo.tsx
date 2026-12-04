import { QuantityStepper } from "@locusgraph/components";
import { formatProp } from "../../../registry/control-values";
import { defineDemo, select, toggle } from "../../../registry/define-demo";
import {
  ControlledExample,
  SizesExample,
  StatesExample,
  WithoutCheckoutExample,
} from "./quantity-stepper/quantity-examples";

const sizes = ["default", "sm", "lg"] as const;

export default defineDemo({
  title: "Quantity Stepper",
  isNew: true,
  description:
    "Add to bag that opens into a stepper. The button shrinks into the count while remove, add and checkout grow out of it. The count and the total roll the way they changed; at one, remove turns into a red trash glyph, and removing the last one folds it back.",
  controls: {
    size: select(sizes),
    checkout: toggle(true),
    price: toggle(true),
    disabled: toggle(false),
  },
  playground: ({ size, checkout, price, disabled }) => (
    <QuantityStepper
      key={`${size}-${checkout}-${price}`}
      size={size}
      showCheckout={checkout}
      price={price ? 24 : undefined}
      disabled={disabled}
    />
  ),
  code: ({ size, checkout, price, disabled }) =>
    `<QuantityStepper${formatProp("size", size, "default")}${price ? " price={24}" : ""}${checkout ? "" : " showCheckout={false}"}${disabled ? " disabled" : ""} />`,
  props: [
    { name: "value", type: "number" },
    { name: "defaultValue", type: "number", defaultValue: "0" },
    { name: "onValueChange", type: "(value: number) => void" },
    { name: "max", type: "number", defaultValue: "99" },
    { name: "price", type: "number" },
    { name: "formatPrice", type: "(amount: number) => string", defaultValue: "US dollars" },
    { name: "addLabel", type: "ReactNode", defaultValue: '"Add to bag"' },
    { name: "icon", type: "ReactNode", defaultValue: "a bag" },
    { name: "checkoutLabel", type: "ReactNode", defaultValue: '"Checkout"' },
    { name: "onCheckout", type: "() => void" },
    { name: "showCheckout", type: "boolean", defaultValue: "true" },
    { name: "size", type: sizes.join(" | "), defaultValue: "default" },
    { name: "disabled", type: "boolean", defaultValue: "false" },
  ],
  examples: {
    States: {
      description:
        "Empty shows the add button. At one, remove is a red trash glyph that empties it. At the limit, add disables. Disabled keeps the count but stops every key.",
      component: StatesExample,
      code: `<QuantityStepper price={24} />\n<QuantityStepper price={24} defaultValue={1} />\n<QuantityStepper price={24} defaultValue={3} />\n<QuantityStepper price={24} defaultValue={5} max={5} />\n<QuantityStepper price={24} defaultValue={2} disabled />`,
    },
    Sizes: {
      description: "Small, default and large follow the control heights.",
      component: SizesExample,
      code: `<QuantityStepper size="sm" price={24} defaultValue={2} />\n<QuantityStepper price={24} defaultValue={2} />\n<QuantityStepper size="lg" price={24} defaultValue={2} />`,
    },
    WithoutCheckout: {
      description:
        "Without checkout it is a plain stepper that opens from a labelled button: seats, keys, anything counted.",
      component: WithoutCheckoutExample,
      code: `<QuantityStepper showCheckout={false} addLabel="Add seat" icon={<UsersThreeIcon weight="bold" aria-hidden />} />`,
    },
    Controlled: {
      description:
        "Pass value and onValueChange to keep the count in your state. Prices with cents keep two decimals.",
      component: ControlledExample,
      code: `const [count, setCount] = useState(2);\n\n<QuantityStepper value={count} onValueChange={setCount} price={12.5} max={9} checkoutLabel="Order" onCheckout={order} />`,
    },
  },
});
