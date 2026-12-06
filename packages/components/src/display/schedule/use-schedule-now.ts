"use client";

import * as React from "react";
import { minutesIntoDay, toScheduleDate } from "./model/schedule-time";

const minute = 60_000;

function useScheduleNow(fixedNow?: Date) {
  const [clientNow, setClientNow] = React.useState<Date | null>(null);
  React.useEffect(() => {
    if (fixedNow) return;
    setClientNow(new Date());
    const timer = setInterval(() => setClientNow(new Date()), minute);
    return () => clearInterval(timer);
  }, [fixedNow]);
  const now = fixedNow ?? clientNow;
  if (!now) return { today: "", nowMinutes: -1 };
  return { today: toScheduleDate(now), nowMinutes: minutesIntoDay(now) };
}

export { useScheduleNow };
