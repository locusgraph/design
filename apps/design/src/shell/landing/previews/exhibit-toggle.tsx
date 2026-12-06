type ExhibitOption<Value extends string> = { value: Value; label: string };

type ExhibitToggleProps<Value extends string> = {
  label: string;
  options: ExhibitOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
};

export function ExhibitToggle<Value extends string>({
  label,
  options,
  value,
  onChange,
}: ExhibitToggleProps<Value>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center gap-0.5 rounded-pill bg-background/70 p-0.5 ring-1 ring-border"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="exhibit-option rounded-pill px-2.5 py-1 font-mono text-[0.6875rem] text-muted-foreground locus-focus-ring aria-pressed:bg-foreground aria-pressed:text-background"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
