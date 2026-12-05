"use client";

import { CaretRight as CaretRightIcon } from "@phosphor-icons/react/ssr";
import * as React from "react";
import { cn } from "../../cn";
import { eventsOnDate } from "./model/schedule-event";
import { minutesIntoDay, toScheduleDate } from "./model/schedule-time";
import { ScheduleAgendaDay, type ScheduleAgendaDayProps } from "./parts/schedule-agenda-day";

type WeekAgendaProps = Omit<React.ComponentProps<"div">, "children" | "onSelect"> &
  Pick<ScheduleAgendaDayProps, "locale" | "todayLabel" | "emptyLabel" | "isDimmed" | "onSelect"> & {
    dates: string[];
    events: ScheduleAgendaDayProps["events"];
    now?: Date;
    showPast?: boolean;
    defaultShowPast?: boolean;
    onShowPastChange?: (showPast: boolean) => void;
    doneLabel?: string;
  };

function earlierDaysLabel(count: number) {
  return `${count === 1 ? "1 earlier day" : `${count} earlier days`} this week`;
}

function WeekAgenda({
  dates,
  events,
  now: nowProp,
  locale,
  todayLabel,
  emptyLabel,
  doneLabel = "This week is done.",
  isDimmed,
  onSelect,
  showPast: showPastProp,
  defaultShowPast = false,
  onShowPastChange,
  className,
  ...props
}: WeekAgendaProps) {
  const now = nowProp ?? new Date();
  const today = toScheduleDate(now);
  const [ownShowPast, setOwnShowPast] = React.useState(defaultShowPast);
  const showPast = showPastProp ?? ownShowPast;
  const pastDates = dates.filter((date) => date < today);
  const shownDates = showPast ? dates : dates.filter((date) => date >= today);
  const togglePast = () => {
    setOwnShowPast(!showPast);
    onShowPastChange?.(!showPast);
  };

  return (
    <div data-slot="week-agenda" className={cn("flex max-w-160 flex-col", className)} {...props}>
      {pastDates.length > 0 ? (
        <button
          type="button"
          aria-expanded={showPast}
          onClick={togglePast}
          className="group/past mb-3 inline-flex items-center gap-1.5 self-start rounded-md py-1 pr-2 pl-1.5 text-[0.8125rem] text-muted-foreground transition-colors duration-150 locus-focus-ring [@media(hover:hover)_and_(pointer:fine)]:hover:bg-muted [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground"
        >
          <CaretRightIcon
            weight="bold"
            aria-hidden
            className="size-3 transition-transform duration-200 ease-locus-out group-aria-expanded/past:rotate-90 motion-reduce:transition-none"
          />
          {showPast ? "Hide earlier days" : earlierDaysLabel(pastDates.length)}
        </button>
      ) : null}
      {shownDates.length === 0 ? (
        <p className="pt-1.25 text-[0.8125rem] text-faint">{doneLabel}</p>
      ) : null}
      {shownDates.map((date) => (
        <ScheduleAgendaDay
          key={date}
          date={date}
          events={eventsOnDate(events, date)}
          today={today}
          nowMinutes={minutesIntoDay(now)}
          locale={locale}
          todayLabel={todayLabel}
          emptyLabel={emptyLabel}
          isDimmed={isDimmed}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export { WeekAgenda, type WeekAgendaProps };
