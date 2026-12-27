import ms from "ms";

const LIFETIME = "1 month";

// When a session that starts at the given time (in milliseconds) ends.
export function sessionEnd(start) {
  return start + ms(LIFETIME);
}

export function isExpired(start, now = Date.now()) {
  return now >= sessionEnd(start);
}
