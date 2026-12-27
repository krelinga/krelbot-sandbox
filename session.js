import ms from "ms";

const LIFETIME = "12 hours";

// When a session that starts at the given time (in milliseconds) ends.
export function sessionEnd(start) {
  return start + ms(LIFETIME);
}

export function isExpired(start, now = Date.now()) {
  return now >= sessionEnd(start);
}

// How long a session has left, in milliseconds. Never negative.
export function timeLeft(start, now = Date.now()) {
  return Math.max(0, sessionEnd(start) - now);
}

// The same in minutes, rounded up, so that 0 means that the session has ended.
export function minutesLeft(start, now = Date.now()) {
  return Math.ceil(timeLeft(start, now) / 60_000);
}
