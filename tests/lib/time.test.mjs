import test from "node:test";
import assert from "node:assert/strict";
import { clockTime } from "../../src/lib/time.mjs";

test("a visitor anywhere sees the time in Kochi", () => {
  assert.equal(clockTime(new Date("2026-12-04T19:01:00Z")), "00:31");
  assert.equal(clockTime(new Date("2026-12-04T08:00:00Z")), "13:30");
});

test("midnight in Kochi reads 00:00, never 24:00", () => {
  assert.equal(clockTime(new Date("2026-12-04T18:30:00Z")), "00:00");
});

test("a broken clock shows a placeholder instead of an error", () => {
  assert.equal(clockTime(new Date("not a date")), "--:--");
  assert.equal(clockTime(undefined), "--:--");
});
