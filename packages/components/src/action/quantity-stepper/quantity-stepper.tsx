"use client";

import { ShoppingBag as BagIcon, Plus as PlusIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "../../cn";
import { faceClasses, MorphCell, MorphTray, trayKey } from "../../motion/morph-tray";
import { RollingText } from "../../motion/rolling-text";
import { useMeasuredWidth } from "../../motion/use-measured-width";
import { Button } from "../button";
import { formatUsd, keySizes, type QuantitySize, RemoveIcon } from "./quantity-parts";

type QuantityStepperProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  price?: number;
  formatPrice?: (amount: number) => string;
  addLabel?: React.ReactNode;
  icon?: React.ReactNode;
  checkoutLabel?: React.ReactNode;
  onCheckout?: () => void;
  showCheckout?: boolean;
  size?: QuantitySize;
  disabled?: boolean;
};

function QuantityStepper({
  value,
  defaultValue = 0,
  onValueChange,
  max = 99,
  price,
  formatPrice = formatUsd,
  addLabel = "Add to bag",
  icon,
  checkoutLabel = "Checkout",
  onCheckout,
  showCheckout = true,
  size = "default",
  disabled = false,
  className,
  style,
  ...props
}: QuantityStepperProps) {
  const [ownCount, setOwnCount] = useState(defaultValue);
  const [direction, setDirection] = useState(1);
  const [labelRef, closedWidth] = useMeasuredWidth<HTMLSpanElement>();
  const [checkoutRef, checkoutWidth] = useMeasuredWidth<HTMLSpanElement>();
  const root = useRef<HTMLDivElement>(null);
  const addFirst = useRef<HTMLButtonElement>(null);
  const addOne = useRef<HTMLButtonElement>(null);
  const count = value ?? ownCount;
  const open = count > 0;
  const shownCount = Math.max(count, 1);
  const keys = keySizes[size];
  const latest = useRef(count);

  useLayoutEffect(() => {
    latest.current = count;
  }, [count]);

  useEffect(() => {
    if (!root.current?.contains(document.activeElement)) return;
    (open ? addOne : addFirst).current?.focus();
  }, [open]);

  const step = (by: number) => {
    const next = Math.min(max, Math.max(0, latest.current + by));
    if (next === latest.current) return;
    latest.current = next;
    setDirection(Math.sign(by));
    if (value === undefined) setOwnCount(next);
    onValueChange?.(next);
  };

  return (
    <MorphTray
      ref={root}
      role="group"
      aria-label="Quantity"
      data-slot="quantity-stepper"
      data-state={open ? "open" : "closed"}
      data-size={size}
      data-disabled={disabled || undefined}
      className={className}
      style={style}
      {...props}
    >
      <MorphCell shown={open} width={keys.width}>
        <Button
          variant="ghost"
          size={keys.icon}
          disabled={disabled}
          aria-label={count > 1 ? "Remove one" : "Remove all"}
          data-tone={count > 1 ? undefined : "destructive"}
          onClick={() => step(-1)}
          className={cn(trayKey, count <= 1 && "text-destructive")}
        >
          <RemoveIcon lastOne={count <= 1} />
        </Button>
      </MorphCell>
      <MorphCell shown spaced={open} width={open ? keys.width : closedWidth}>
        <Button
          ref={addFirst}
          variant="ghost"
          size={keys.text}
          disabled={disabled}
          tabIndex={open ? -1 : undefined}
          onClick={open ? undefined : () => step(1)}
          className={cn(trayKey, "w-full px-0", open && "pointer-events-none")}
        >
          <span className="grid place-items-center">
            <span
              ref={labelRef}
              aria-hidden={open || undefined}
              className={cn("inline-flex items-center gap-2", keys.inset, faceClasses(!open))}
            >
              {icon ?? <BagIcon weight="bold" aria-hidden />}
              {addLabel}
              {price === undefined ? null : (
                <span className="font-normal text-muted-foreground">{formatPrice(price)}</span>
              )}
            </span>
            <span aria-hidden className={faceClasses(open)}>
              <RollingText text={String(shownCount)} direction={direction} />
            </span>
          </span>
        </Button>
      </MorphCell>
      <MorphCell shown={open} spaced width={keys.width}>
        <Button
          ref={addOne}
          variant="ghost"
          size={keys.icon}
          aria-label="Add one"
          disabled={disabled || count >= max}
          onClick={() => step(1)}
          className={trayKey}
        >
          <PlusIcon weight="bold" aria-hidden />
        </Button>
      </MorphCell>
      {showCheckout ? (
        <MorphCell shown={open} spaced late width={checkoutWidth}>
          <Button
            size={keys.text}
            disabled={disabled}
            onClick={onCheckout}
            className="w-full rounded-none px-0 shadow-none locus-focus-ring-inset active:not-disabled:scale-100"
          >
            <span ref={checkoutRef} className={cn("inline-flex items-center gap-2", keys.inset)}>
              {checkoutLabel}
              {price === undefined ? null : (
                <span className="font-normal opacity-70">
                  <RollingText text={formatPrice(shownCount * price)} direction={direction} />
                </span>
              )}
            </span>
          </Button>
        </MorphCell>
      ) : null}
      <span aria-live="polite" className="sr-only">
        {open ? `In bag: ${shownCount}` : ""}
      </span>
    </MorphTray>
  );
}

export { QuantityStepper, type QuantityStepperProps };
