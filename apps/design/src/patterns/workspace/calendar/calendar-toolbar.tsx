import {
  Button,
  NativeSelect,
  NativeSelectOption,
  ToggleGroup,
  ToggleGroupItem,
} from "@locusgraph/components";
import {
  CaretLeft as CaretLeftIcon,
  CaretRight as CaretRightIcon,
  CalendarDots as GridIcon,
  Plus as PlusIcon,
  MagnifyingGlass as SearchIcon,
  ListBullets as TimelineIcon,
} from "@phosphor-icons/react/ssr";

type CalendarView = "grid" | "timeline";

type CalendarDayCount = "5" | "7";

type CalendarToolbarProps = {
  rangeLabel: string;
  atToday: boolean;
  query: string;
  matches: number;
  view: CalendarView;
  dayCount: CalendarDayCount;
  onToday: () => void;
  onStep: (direction: -1 | 1) => void;
  onQueryChange: (query: string) => void;
  onViewChange: (view: CalendarView) => void;
  onDayCountChange: (count: CalendarDayCount) => void;
  onNewMeeting: () => void;
};

function isCalendarView(value: string): value is CalendarView {
  return value === "grid" || value === "timeline";
}

function CalendarToolbar({
  rangeLabel,
  atToday,
  query,
  matches,
  view,
  dayCount,
  onToday,
  onStep,
  onQueryChange,
  onViewChange,
  onDayCountChange,
  onNewMeeting,
}: CalendarToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex min-w-0 items-center gap-1">
        <Button variant="ghost" size="sm" onClick={onToday} disabled={atToday}>
          Today
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Previous week"
          onClick={() => onStep(-1)}
        >
          <CaretLeftIcon weight="bold" aria-hidden />
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label="Next week" onClick={() => onStep(1)}>
          <CaretRightIcon weight="bold" aria-hidden />
        </Button>
        <h2
          key={rangeLabel}
          className="ml-1.5 animate-[locus-enter-rise_200ms_var(--ease-locus-out)] truncate text-base font-semibold tracking-tight tabular-nums motion-reduce:animate-none"
        >
          {rangeLabel}
        </h2>
      </div>
      <div className="ml-auto flex flex-wrap items-center gap-1.5">
        <label className="flex h-control-sm w-[min(17rem,60vw)] cursor-text items-center gap-2 rounded-md bg-[color-mix(in_oklab,var(--locus-foreground)_3%,var(--locus-background))] px-2.5 ring-1 ring-input transition-shadow duration-150 ring-inset focus-within:ring-ring">
          <SearchIcon
            weight="bold"
            aria-hidden
            className="size-3.5 shrink-0 text-muted-foreground"
          />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            onKeyDown={(event) => event.key === "Escape" && onQueryChange("")}
            placeholder="Search"
            aria-label="Search in calendar"
            className="min-w-0 flex-1 bg-transparent text-[0.8125rem] outline-none placeholder:text-faint"
          />
          {query.trim() ? (
            <span aria-live="polite" className="shrink-0 text-2xs text-faint tabular-nums">
              {matches}
            </span>
          ) : null}
        </label>
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          value={view}
          onValueChange={(value) => isCalendarView(value) && onViewChange(value)}
          aria-label="Calendar view"
        >
          <ToggleGroupItem value="grid" aria-label="Calendar grid" title="Calendar">
            <GridIcon weight="bold" aria-hidden />
          </ToggleGroupItem>
          <ToggleGroupItem value="timeline" aria-label="Timeline" title="Timeline">
            <TimelineIcon weight="bold" aria-hidden />
          </ToggleGroupItem>
        </ToggleGroup>
        <NativeSelect
          aria-label="Days shown"
          size="sm"
          className="min-w-34"
          value={dayCount}
          onChange={(event) => onDayCountChange(event.target.value === "7" ? "7" : "5")}
        >
          <NativeSelectOption value="5">Weekdays</NativeSelectOption>
          <NativeSelectOption value="7">Full week</NativeSelectOption>
        </NativeSelect>
        <Button size="sm" onClick={onNewMeeting}>
          <PlusIcon weight="bold" aria-hidden />
          New meeting
        </Button>
      </div>
    </div>
  );
}

export { type CalendarDayCount, CalendarToolbar, type CalendarToolbarProps, type CalendarView };
