const TIME_ZONE = "Asia/Jakarta";
const LOCALE = "id-ID";

function parseDate(value: string | Date): Date {
  if (value instanceof Date) {
    return value;
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Date(`${value}T00:00:00+07:00`);
  }

  return new Date(value);
}

export function formatDate(value: string | Date | null | undefined): string {
  if (!value) return "—";

  const date = parseDate(value);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat(LOCALE, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(date);
}

export function formatShortDate(
  value: string | Date | null | undefined,
): string {
  if (!value) return "—";

  const date = parseDate(value);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat(LOCALE, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(date);
}

export function formatFullDate(
  value: string | Date | null | undefined,
): string {
  if (!value) return "—";

  const date = parseDate(value);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat(LOCALE, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(date);
}

export function formatTime(
  value: string | Date | null | undefined,
  withSeconds = false,
): string {
  if (!value) return "—";

  const date = parseDate(value);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    ...(withSeconds ? { second: "2-digit" } : {}),
    hourCycle: "h23",
    timeZone: TIME_ZONE,
  }).format(date);
}

export function formatTimeWib(value: string | Date | null | undefined): string {
  const time = formatTime(value);

  return time === "—" ? time : `${time} WIB`;
}

export function getJakartaDate(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: TIME_ZONE,
  }).formatToParts(date);

  const year = parts.find((part) => part.type === "year")?.value;

  const month = parts.find((part) => part.type === "month")?.value;

  const day = parts.find((part) => part.type === "day")?.value;

  return `${year}-${month}-${day}`;
}
