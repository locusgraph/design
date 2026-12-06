import {
  Avatar,
  AvatarFallback,
  Button,
  formatScheduleSpan,
  type ScheduleEvent,
  scheduleKindHue,
} from "@locusgraph/components";
import {
  EnvelopeSimple as EnvelopeIcon,
  MapPin as MapPinIcon,
  PushPin as PinIcon,
  Sparkle as PlacedIcon,
  Trash as TrashIcon,
  VideoCamera as VideoIcon,
  X as XIcon,
} from "@phosphor-icons/react/ssr";
import type { CalendarEventDetails as Details } from "./calendar-data";

type CalendarEventDetailsProps = {
  event: Details;
  close: () => void;
  locale?: string;
  onJoin?: (event: ScheduleEvent) => void;
  onPin?: (event: ScheduleEvent) => void;
  onRemove?: (event: ScheduleEvent) => void;
};

function longDay(date: string, locale?: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function Swatch({ event }: { event: Details }) {
  const hue = event.color ?? scheduleKindHue[event.kind ?? "meeting"];
  return (
    <span
      aria-hidden
      className="mt-1.5 size-2.5 shrink-0 rounded-xs"
      style={{
        background: `color-mix(in oklab, ${hue} 22%, var(--locus-background))`,
        boxShadow: `inset 2px 0 0 ${hue}`,
      }}
    />
  );
}

function Attendees({ names }: { names: string[] }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-1.5">
        {names.slice(0, 6).map((name) => (
          <Avatar key={name} className="size-6 ring-2 ring-popover" title={name}>
            <AvatarFallback className="text-2xs">{name.slice(0, 2)}</AvatarFallback>
          </Avatar>
        ))}
      </div>
      <span className="text-xs text-muted-foreground">{names.length} people</span>
    </div>
  );
}

function CalendarEventDetails({
  event,
  close,
  locale,
  onJoin,
  onPin,
  onRemove,
}: CalendarEventDetailsProps) {
  const online = event.where === "Google Meet";
  const PlaceIcon = online ? VideoIcon : MapPinIcon;
  return (
    <div className="flex flex-col gap-3 p-4">
      <div className="flex items-start gap-2.5">
        <Swatch event={event} />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="text-sm font-semibold text-pretty">{event.title}</p>
          <p className="text-xs text-muted-foreground tabular-nums">
            {longDay(event.date, locale)} · {formatScheduleSpan(event.start, event.end)}
          </p>
          {event.calendarName ? (
            <p className="truncate text-xs text-faint">{event.calendarName}</p>
          ) : null}
        </div>
        <Button variant="ghost" size="icon-xs" aria-label="Close" onClick={close}>
          <XIcon weight="bold" aria-hidden />
        </Button>
      </div>
      {event.where ? (
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <PlaceIcon weight="bold" aria-hidden className="size-3.5" />
          {event.where}
        </p>
      ) : null}
      {event.attendees && event.attendees.length > 1 ? <Attendees names={event.attendees} /> : null}
      {event.guests?.length ? (
        <div className="flex flex-col gap-1">
          <span className="text-xs text-faint">Guests by email</span>
          {event.guests.map((guest) => (
            <span key={guest} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <EnvelopeIcon weight="bold" aria-hidden className="size-3.5 shrink-0" />
              <span className="truncate">{guest}</span>
            </span>
          ))}
        </div>
      ) : null}
      {event.note ? (
        <p className="text-xs leading-relaxed text-pretty text-muted-foreground">{event.note}</p>
      ) : null}
      {event.placed ? (
        <p className="flex items-start gap-1.5 bg-muted px-2.5 py-2 text-xs text-pretty text-muted-foreground">
          <PlacedIcon weight="fill" aria-hidden className="mt-0.5 size-3 shrink-0 text-memory" />
          Placed by your assistant. If a meeting lands here, it moves to the next free stretch.
        </p>
      ) : null}
      <div className="flex flex-wrap gap-1.5">
        {online && onJoin ? (
          <Button size="sm" onClick={() => onJoin(event)}>
            <VideoIcon weight="bold" aria-hidden />
            Join
          </Button>
        ) : null}
        {event.placed && onPin ? (
          <Button size="sm" variant="outline" onClick={() => onPin(event)}>
            <PinIcon weight="bold" aria-hidden />
            Pin it here
          </Button>
        ) : null}
        {!event.placed && onRemove ? (
          <Button size="sm" variant="ghost" onClick={() => onRemove(event)}>
            <TrashIcon weight="bold" aria-hidden />
            Remove
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export { CalendarEventDetails, type CalendarEventDetailsProps };
