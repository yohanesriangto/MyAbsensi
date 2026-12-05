export function getJakartaDate(date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });

  const parts = formatter.formatToParts(date);

  const year = parts.find((part) => part.type === 'year')!.value;

  const month = parts.find((part) => part.type === 'month')!.value;

  const day = parts.find((part) => part.type === 'day')!.value;

  return `${year}-${month}-${day}`;
}

export function getLastNDates(
  days: number,
  referenceDate: Date = new Date(),
): string[] {
  if (!Number.isSafeInteger(days) || days <= 0) {
    throw new Error('Days must be a positive integer');
  }

  const today = getJakartaDate(referenceDate);

  const [year, month, day] = today.split('-').map(Number);

  const dates: string[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(Date.UTC(year, month - 1, day - i));

    dates.push(date.toISOString().slice(0, 10));
  }

  return dates;
}