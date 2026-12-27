import assert from "node:assert/strict";
import { test } from "node:test";
import { isExpired, minutesLeft, sessionEnd, timeLeft } from "../session.js";

test("a new session has not expired", () => {
  assert.equal(isExpired(1000, 1001), false);
});

test("a session expires at its end", () => {
  assert.equal(isExpired(1000, sessionEnd(1000) - 1), false);
  assert.equal(isExpired(1000, sessionEnd(1000)), true);
});

test("the time left counts down to zero", () => {
  assert.equal(timeLeft(1000, sessionEnd(1000) - 5), 5);
  assert.equal(timeLeft(1000, sessionEnd(1000) + 5), 0);
});

test("the minutes left are rounded up", () => {
  assert.equal(minutesLeft(1000, sessionEnd(1000) - 60_001), 2);
  assert.equal(minutesLeft(1000, sessionEnd(1000) - 1), 1);
  assert.equal(minutesLeft(1000, sessionEnd(1000)), 0);
});
