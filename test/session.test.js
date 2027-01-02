import assert from "node:assert/strict";
import { test } from "node:test";
import { hoursLeft, isExpired, sessionEnd } from "../session.js";

test("a new session has not expired", () => {
  assert.equal(isExpired(1000, 1001), false);
});

test("a session expires at its end", () => {
  assert.equal(isExpired(1000, sessionEnd(1000) - 1), false);
  assert.equal(isExpired(1000, sessionEnd(1000)), true);
});

test("counts the full hours that are left", () => {
  assert.equal(hoursLeft(0, 0), 12);
  assert.equal(hoursLeft(0, 1), 11);
  assert.equal(hoursLeft(0, sessionEnd(0)), 0);
  assert.equal(hoursLeft(0, sessionEnd(0) + 1), 0);
});
