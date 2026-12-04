// 24-hour clock time in a given time zone, e.g. "00:31".
export function clockTime(date, timeZone = "Asia/Kolkata") {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "--:--";
  return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone }).format(date);
}
