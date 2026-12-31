import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import projects from "../src/data/projects.js";
import profile from "../src/data/profile.js";
test("CV and contacts", () => {
  assert.ok(existsSync("public" + profile.cv));
  assert.match(profile.phone.replace(/\D/g, ""), /^92\d{10}$/);
});
test("unique projects and direct links", () => {
  assert.equal(new Set(projects.map((p) => p.id)).size, projects.length);
  for (const p of projects) {
    assert.ok(p.features.length && p.tags.length);
    if (p.github) assert.match(p.github, /^https:\/\/github.com\/[^/]+\/[^/]+/);
    if (p.webapp) assert.equal(new URL(p.webapp).protocol, "https:");
  }
});
