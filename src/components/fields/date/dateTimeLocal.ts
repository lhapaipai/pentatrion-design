import { z } from "zod/v4-mini";

// z.iso.datetime({ local: true }) still accepts a trailing "Z"
export const dateTimeLocalSchema = z.iso
  .datetime({ local: true, precision: -1 })
  .check(z.regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/));

export function formatDateTimeLocal(date: Date, timeZone: string) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const parts: Record<string, string> = {};
  for (const { type, value } of formatter.formatToParts(date)) {
    parts[type] = value;
  }
  // years < 1000 must be padded or the native input rejects the value
  return `${parts.year.padStart(4, "0")}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}
