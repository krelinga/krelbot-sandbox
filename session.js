import ms from "ms";

const LIFETIME = "12 hours";

// When a session that starts at the given time (in milliseconds) ends.
export function sessionEnd(start) {
  return start + ms(LIFETIME);
}

export function isExpired(start, now = Date.now()) {
  return now >= sessionEnd(start);
}

// The full hours until the session ends, for display. 0 once it has expired.
export function hoursLeft(start, now = Date.now()) {
  return Math.max(0, Math.floor((sessionEnd(start) - now) / ms("1 hour")));
}
