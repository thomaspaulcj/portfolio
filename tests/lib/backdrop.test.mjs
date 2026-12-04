import test from "node:test";
import assert from "node:assert/strict";
import { glowAt } from "../../src/lib/backdrop.mjs";

test("the light is at full strength when a visitor lands at the top", () => {
  assert.equal(glowAt(0, 800, 4000), 1);
});

test("the light dims while the visitor reads the middle of the page", () => {
  assert.equal(glowAt(2000, 800, 4000), 0);
  assert.ok(glowAt(360, 800, 4000) > 0 && glowAt(360, 800, 4000) < 1);
});

test("the light returns at the very bottom of the page", () => {
  assert.equal(glowAt(3200, 800, 4000), 1);
});

test("a page shorter than the screen, or a window with no size, stays lit instead of breaking", () => {
  assert.equal(glowAt(0, 800, 600), 1);
  assert.equal(glowAt(0, 0, 0), 1);
});
