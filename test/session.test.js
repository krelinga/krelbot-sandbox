import assert from "node:assert/strict";
import { test } from "node:test";
import { isExpired, sessionEnd, timeLeft } from "../session.js";

test("a new session has not expired", () => {
  assert.equal(isExpired(1000, 1001), false);
});

test("a session expires at its end", () => {
  assert.equal(isExpired(1000, sessionEnd(1000) - 1), false);
  assert.equal(isExpired(1000, sessionEnd(1000)), true);
});

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

// The text for a session that has the given number of milliseconds left.
function textFor(left) {
  return timeLeft(1000, sessionEnd(1000) - left);
}

test("the time left is readable text", () => {
  assert.equal(timeLeft(1000, 1000), "12 hours");
  assert.equal(textFor(3 * HOUR), "3 hours");
  assert.equal(textFor(HOUR), "1 hour");
  assert.equal(textFor(5 * MINUTE), "5 minutes");
  assert.equal(textFor(MINUTE), "1 minute");
  assert.equal(textFor(30 * SECOND), "30 seconds");
  assert.equal(textFor(SECOND), "1 second");
});

test("the time left is never more than there really is", () => {
  assert.equal(textFor(3 * HOUR - 1), "2 hours");
  assert.equal(textFor(2 * HOUR - 1), "1 hour");
  assert.equal(textFor(HOUR - 1), "59 minutes");
  assert.equal(textFor(MINUTE - 1), "59 seconds");
  assert.equal(textFor(SECOND - 1), "less than a second");
  assert.equal(textFor(1), "less than a second");
});

test("an expired session has no time left", () => {
  assert.equal(textFor(0), "expired");
  assert.equal(textFor(-HOUR), "expired");
});

test("the time left is counted from the current time by default", () => {
  assert.equal(timeLeft(Date.now() - HOUR - MINUTE), "10 hours");
  assert.equal(timeLeft(0), "expired");
});
