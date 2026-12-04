import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@locusgraph/components";

const sorts = ["Newest", "Most used", "Cost: low to high", "Cost: high to low", "Recently run"];

function SortSelect({
  defaultValue = "Newest",
  size,
  disabled,
  invalid,
}: {
  defaultValue?: string;
  size?: "sm" | "default";
  disabled?: boolean;
  invalid?: boolean;
}) {
  return (
    <Select variant="pill" defaultValue={defaultValue} disabled={disabled}>
      <SelectTrigger label="Sort" size={size} aria-label="Sort" aria-invalid={invalid || undefined}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {sorts.map((sort) => (
          <SelectItem key={sort} value={sort}>
            {sort}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function Labelled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2">
      {children}
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export function PillExample() {
  return <SortSelect />;
}

export function PillStatesExample() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-x-8 gap-y-6">
      <Labelled label="Default">
        <SortSelect />
      </Labelled>
      <Labelled label="Small">
        <SortSelect size="sm" defaultValue="Most used" />
      </Labelled>
      <Labelled label="Invalid">
        <SortSelect invalid />
      </Labelled>
      <Labelled label="Disabled">
        <SortSelect disabled />
      </Labelled>
    </div>
  );
}

export function PillPlaceholderExample() {
  return (
    <Select variant="pill">
      <SelectTrigger aria-label="Region">
        <SelectValue placeholder="Pick a region" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="us">United States</SelectItem>
        <SelectItem value="eu">Europe</SelectItem>
        <SelectItem value="in">India</SelectItem>
      </SelectContent>
    </Select>
  );
}
