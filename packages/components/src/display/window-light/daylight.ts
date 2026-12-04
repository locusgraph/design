type DayStop = {
  at: number;
  name: string;
  lit: string;
  shade: string;
  tint: string;
  ink: string;
};

type DayLook = {
  name: string;
  lit: string;
  shade: string;
  tint: string;
  ink: string;
  open: number;
  sweep: number;
  height: number;
  night: boolean;
};

const minutesInDay = 1440;

const nightStop = {
  name: "Night",
  lit: "#363b50",
  shade: "#1c1f2f",
  tint: "#8f97bb",
  ink: "#ebe9f3",
};

function dayStops(sunrise: number, sunset: number): DayStop[] {
  const noon = (sunrise + sunset) / 2;
  return [
    { at: 0, ...nightStop },
    {
      at: sunrise - 1,
      name: "Blue hour",
      lit: "#6a6f8f",
      shade: "#383c57",
      tint: "#aeb0cf",
      ink: "#ebe9f3",
    },
    {
      at: sunrise,
      name: "Dawn",
      lit: "#ece0dc",
      shade: "#b9a8a7",
      tint: "#f7c3b5",
      ink: "#2c2321",
    },
    {
      at: sunrise + 1.5,
      name: "Morning",
      lit: "#f8f5f0",
      shade: "#cdc8c1",
      tint: "#fff4e5",
      ink: "#2b2520",
    },
    { at: noon, name: "Midday", lit: "#fdfcfc", shade: "#c7c7c7", tint: "#ffffff", ink: "#26241f" },
    {
      at: sunset - 2.5,
      name: "Afternoon",
      lit: "#f8f3ec",
      shade: "#c8c0b5",
      tint: "#ffead1",
      ink: "#2b231c",
    },
    {
      at: sunset - 0.75,
      name: "Golden hour",
      lit: "#fbf9fa",
      shade: "#c7c7c7",
      tint: "#ffbd8d",
      ink: "#2e1d12",
    },
    {
      at: sunset + 0.5,
      name: "Dusk",
      lit: "#ac9fab",
      shade: "#7c6e80",
      tint: "#d8b2bd",
      ink: "#f3e9ee",
    },
    { at: sunset + 2, ...nightStop },
    { at: 24, ...nightStop },
  ];
}

function mix(from: string, to: string, amount: number) {
  if (from === to || amount <= 0) return from;
  if (amount >= 1) return to;
  return `color-mix(in oklch, ${from}, ${to} ${(amount * 100).toFixed(1)}%)`;
}

function smooth(amount: number) {
  return amount * amount * (3 - 2 * amount);
}

function surrounding(stops: DayStop[], hour: number) {
  for (let index = 0; index < stops.length - 1; index++) {
    const from = stops[index];
    const to = stops[index + 1];
    if (from && to && hour >= from.at && hour < to.at) return [from, to] as const;
  }
  const last = stops[stops.length - 1] as DayStop;
  return [last, last] as const;
}

function sunPath(hour: number, sunrise: number, sunset: number) {
  if (hour >= sunrise && hour <= sunset) {
    const progress = (hour - sunrise) / (sunset - sunrise);
    const height = Math.sin(Math.PI * progress);
    return { sweep: progress, height, open: 1 - height, night: false };
  }
  const nightLength = 24 - sunset + sunrise;
  const since = hour > sunset ? hour - sunset : hour + 24 - sunset;
  const progress = since / nightLength;
  return { sweep: progress, height: Math.sin(Math.PI * progress) * 0.6, open: 0.35, night: true };
}

function lookAt(minutes: number, sunrise = 6.5, sunset = 19): DayLook {
  const hour = (((minutes % minutesInDay) + minutesInDay) % minutesInDay) / 60;
  const [from, to] = surrounding(dayStops(sunrise, sunset), hour);
  const span = to.at - from.at;
  const amount = span > 0 ? smooth((hour - from.at) / span) : 0;
  return {
    name: amount < 0.5 ? from.name : to.name,
    lit: mix(from.lit, to.lit, amount),
    shade: mix(from.shade, to.shade, amount),
    tint: mix(from.tint, to.tint, amount),
    ink: mix(from.ink, to.ink, amount),
    ...sunPath(hour, sunrise, sunset),
  };
}

function minutesOf(date: Date) {
  return date.getHours() * 60 + date.getMinutes() + date.getSeconds() / 60;
}

function formatMinutes(minutes: number) {
  const whole = Math.floor(((minutes % minutesInDay) + minutesInDay) % minutesInDay);
  const date = new Date(2000, 0, 1, Math.floor(whole / 60), whole % 60);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export { type DayLook, formatMinutes, lookAt, minutesInDay, minutesOf };
