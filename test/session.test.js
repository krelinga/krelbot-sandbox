import assert from "node:assert/strict";
import { test } from "node:test";
import { isExpired, sessionEnd } from "../session.js";

test("a new session has not expired", () => {
  assert.equal(isExpired(1000, 1001), false);
});

test("a session expires at its end", () => {
  assert.equal(isExpired(1000, sessionEnd(1000) - 1), false);
  assert.equal(isExpired(1000, sessionEnd(1000)), true);
});
