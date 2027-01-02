import ms from "ms";

const LIFETIME = "12 hours";

// When a session that starts at the given time (in milliseconds) ends.
export function sessionEnd(start) {
  return start + ms(LIFETIME);
}

export function isExpired(start, now = Date.now()) {
  return now >= sessionEnd(start);
}

// How many milliseconds a session has left. Never negative.
export function timeLeft(start, now = Date.now()) {
  return Math.max(0, sessionEnd(start) - now);
}
