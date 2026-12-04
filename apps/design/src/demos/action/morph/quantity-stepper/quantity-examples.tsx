import { QuantityStepper } from "@locusgraph/components";
import { Key as KeyIcon, UsersThree as SeatsIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";

function Labelled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2">
      {children}
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export function StatesExample() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-x-8 gap-y-6">
      <Labelled label="Empty">
        <QuantityStepper price={24} />
      </Labelled>
      <Labelled label="One, remove empties it">
        <QuantityStepper price={24} defaultValue={1} />
      </Labelled>
      <Labelled label="Several">
        <QuantityStepper price={24} defaultValue={3} />
      </Labelled>
      <Labelled label="At the limit of 5">
        <QuantityStepper price={24} defaultValue={5} max={5} />
      </Labelled>
      <Labelled label="Disabled">
        <QuantityStepper price={24} defaultValue={2} disabled />
      </Labelled>
    </div>
  );
}

export function SizesExample() {
  return (
    <div className="flex flex-col items-center gap-4">
      <QuantityStepper size="sm" price={24} defaultValue={2} />
      <QuantityStepper price={24} defaultValue={2} />
      <QuantityStepper size="lg" price={24} defaultValue={2} />
    </div>
  );
}

export function WithoutCheckoutExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <QuantityStepper
        showCheckout={false}
        addLabel="Add seat"
        icon={<SeatsIcon weight="bold" aria-hidden />}
      />
      <QuantityStepper
        showCheckout={false}
        defaultValue={4}
        max={10}
        addLabel="Add key"
        icon={<KeyIcon weight="bold" aria-hidden />}
      />
    </div>
  );
}

export function ControlledExample() {
  const [count, setCount] = useState(2);
  const [ordered, setOrdered] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <QuantityStepper
        value={count}
        onValueChange={(next) => {
          setCount(next);
          setOrdered(false);
        }}
        price={12.5}
        max={9}
        checkoutLabel={ordered ? "Ordered" : "Order"}
        onCheckout={() => setOrdered(true)}
      />
      <p className="text-sm text-muted-foreground tabular-nums">
        {count === 0 ? "Nothing in the bag" : `${count} in the bag`}
      </p>
    </div>
  );
}
