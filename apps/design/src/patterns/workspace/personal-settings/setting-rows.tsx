import { Label, Switch } from "@locusgraph/components";
import type * as React from "react";

type SettingsBlockProps = {
  title: string;
  count?: number;
  actions?: React.ReactNode;
  children: React.ReactNode;
};

function SettingsBlock({ title, count, actions, children }: SettingsBlockProps) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          {title}
          {count === undefined ? null : (
            <span className="text-xs font-normal text-faint tabular-nums">{count}</span>
          )}
        </h2>
        {actions}
      </div>
      {children}
    </section>
  );
}

const rowHover =
  "-mx-2 rounded-md px-2 transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-muted/60";

type SwitchRowProps = {
  id: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  children?: React.ReactNode;
};

function SwitchRow({
  id,
  label,
  description,
  checked,
  onCheckedChange,
  disabled,
  children,
}: SwitchRowProps) {
  return (
    <li className={`${rowHover} flex items-center justify-between gap-4 py-2.5`}>
      <div className="flex min-w-0 flex-col">
        <Label htmlFor={id} className="text-sm font-medium">
          {label}
        </Label>
        {description ? (
          <span className="text-xs text-pretty text-muted-foreground">{description}</span>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center gap-3">
        {children}
        <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} disabled={disabled} />
      </div>
    </li>
  );
}

export { rowHover, SettingsBlock, SwitchRow };
