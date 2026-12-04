import test from "node:test";
import assert from "node:assert/strict";
import { projects } from "../../src/lib/projects.mjs";

test("every project a visitor opens has a story and somewhere to go next", () => {
  for (const project of projects) {
    assert.ok(project.name && project.tagline && project.caption, `${project.id} is missing a title line`);
    assert.ok(project.description.length > 40, `${project.id} has no real description`);
    assert.ok(project.stack.length > 0, `${project.id} lists no tools`);
    assert.ok(project.links.length > 0, `${project.id} has no link`);
  }
});

test("project links are safe to open: https only and never repeated", () => {
  const seen = new Set();
  for (const { href } of projects.flatMap((project) => project.links)) {
    assert.equal(new URL(href).protocol, "https:");
    assert.ok(!seen.has(href), `duplicate link ${href}`);
    seen.add(href);
  }
});

test("each project opens on its own: the list is not empty and ids are unique", () => {
  assert.ok(projects.length > 0);
  assert.equal(new Set(projects.map((project) => project.id)).size, projects.length);
});
