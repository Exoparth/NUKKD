import { TIME_ZONE } from '../config/catalog.js';

export const DAY = 24 * 60 * 60 * 1000;

const WEEKDAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

// Weekday (0 = Sunday), minutes from midnight and calendar date of `date` in
// the neighbourhood's time zone.
export const localParts = (date = new Date(), timeZone = TIME_ZONE) => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'short',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return {
    day: WEEKDAYS[parts.weekday],
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
    dateKey: `${parts.year}-${parts.month}-${parts.day}`,
  };
};

// Accepts epoch milliseconds or an ISO string; returns a Date or null.
export const toDate = (value) => {
  if (value === undefined || value === null || value === '') {
    return null;
  }
  const date = new Date(typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : value);
  return Number.isNaN(date.getTime()) ? null : date;
};
