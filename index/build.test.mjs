import { test } from "node:test";
import assert from "node:assert/strict";
import { buildIndex } from "./build.mjs";

test("indexes a workspace template + its embedded agents (metadata only)", () => {
  const idx = buildIndex("../workspaces");
  const w = idx.workspaces.find((x) => x.key === "opcify_starter");
  assert.ok(w, "opcify_starter present");
  assert.equal(w.name, "Opcify Starter");
  assert.equal(w.category, "general");
  assert.equal(w.icon, "building");
  assert.equal(w.path, "workspaces/opcify_starter");
  assert.ok(Array.isArray(w.skills) && w.skills.includes("opcify"));
  assert.equal(w.demoData, true);
  const coo = w.agents.find((a) => a.dir === "coo");
  assert.ok(coo, "coo agent present");
  assert.equal(coo.role, "orchestrator");
  assert.ok(Array.isArray(coo.skillKeys));
  assert.equal(coo.soul, undefined, "bodies are NOT in the index");
});

test("top-level shape", () => {
  const idx = buildIndex("../workspaces");
  assert.equal(idx.repo, "opcify/workspaces");
  assert.ok(idx.workspaces.length >= 8, "at least the 8 known workspace templates are indexed");
});
