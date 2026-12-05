const minutesPerDay = 24 * 60;

function toScheduleDate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function parseIsoDate(value: string) {
  return new Date(`${value}T00:00:00`);
}

function addScheduleDays(value: string, days: number) {
  const date = parseIsoDate(value);
  date.setDate(date.getDate() + days);
  return toScheduleDate(date);
}

function weekStartOf(value: string) {
  const date = parseIsoDate(value);
  return addScheduleDays(value, -((date.getDay() + 6) % 7));
}

function weekDates(start: string, count = 7) {
  return Array.from({ length: count }, (_, index) => addScheduleDays(start, index));
}

function isoWeekday(value: string) {
  return ((parseIsoDate(value).getDay() + 6) % 7) + 1;
}

function isWeekend(value: string) {
  return isoWeekday(value) > 5;
}

function minutesIntoDay(date: Date) {
  return date.getHours() * 60 + date.getMinutes();
}

function formatScheduleClock(minutes: number) {
  const wrapped = ((minutes % minutesPerDay) + minutesPerDay) % minutesPerDay;
  return `${Math.floor(wrapped / 60)}:${String(wrapped % 60).padStart(2, "0")}`;
}

function formatScheduleSpan(start: number, end: number) {
  return `${formatScheduleClock(start)}–${formatScheduleClock(end)}`;
}

function formatScheduleDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours} h ${rest} min` : `${hours} h`;
}

function formatHour(minutes: number) {
  const hour = Math.floor(minutes / 60) % 24;
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelve} ${hour >= 12 ? "PM" : "AM"}`;
}

function formatDate(value: string, options: Intl.DateTimeFormatOptions, locale?: string) {
  return parseIsoDate(value).toLocaleDateString(locale, options);
}

export {
  addScheduleDays,
  formatDate,
  formatHour,
  formatScheduleClock,
  formatScheduleDuration,
  formatScheduleSpan,
  isoWeekday,
  isWeekend,
  minutesIntoDay,
  parseIsoDate,
  toScheduleDate,
  weekDates,
  weekStartOf,
};
