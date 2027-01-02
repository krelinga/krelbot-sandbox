import ms from "ms";

const LIFETIME = "12 hours";
const UNITS = ["1 day", "1 hour", "1 minute", "1 second"].map((unit) => ms(unit));

// When a session that starts at the given time (in milliseconds) ends.
export function sessionEnd(start) {
  return start + ms(LIFETIME);
}

export function isExpired(start, now = Date.now()) {
  return now >= sessionEnd(start);
}

// How long a session that starts at the given time still lasts, as text such as
// "3 hours", or "expired" once it has ended.
export function timeLeft(start, now = Date.now()) {
  if (isExpired(start, now)) return "expired";
  const left = sessionEnd(start) - now;
  const unit = UNITS.find((size) => left >= size);
  if (unit === undefined) return "less than a second";
  // ms() rounds to the nearest unit, which could claim more time than there is,
  // so round down first.
  return ms(Math.floor(left / unit) * unit, { long: true });
}
