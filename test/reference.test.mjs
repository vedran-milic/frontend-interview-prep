import assert from "node:assert/strict";
import test from "node:test";
import { GROUPS, modules, modulesByGroup } from "../src/content/index.js";
import { createProgress, parseProgress } from "../src/progress.js";
import { searchContent } from "../src/search.js";

function memoryProgress() {
  const memory = new Map();
  return createProgress({
    getItem: (key) => (memory.has(key) ? memory.get(key) : null),
    setItem: (key, value) => memory.set(key, value),
  });
}

test("every module sits in exactly one known group", () => {
  const grouped = modulesByGroup().flatMap((section) => section.modules.map((module) => module.id));
  assert.deepEqual([...grouped].sort(), modules.map((module) => module.id).sort());
  assert.ok(modules.every((module) => GROUPS.includes(module.group)));
});

test("search matches every word across lessons and questions", () => {
  const results = searchContent(modules, "stale-while-revalidate");
  assert.ok(results.some((result) => result.kind === "lesson"));
  assert.ok(results.some((result) => result.kind === "question"));
  assert.ok(results.every((result) => result.to.startsWith(`/modules/${result.module.id}/lessons/`)));
  assert.deepEqual(searchContent(modules, "   "), []);
  assert.deepEqual(searchContent(modules, "stale-while-revalidate zzzznotaword"), []);
});

test("flags save a note and can be removed", () => {
  const progress = memoryProgress();
  progress.flagQuestion("git", "git-q10", "  check the default  ");
  assert.equal(progress.load().flags["git-q10"].note, "check the default");
  assert.equal(progress.load().flags["git-q10"].moduleId, "git");
  progress.unflagQuestion("git-q10");
  assert.deepEqual(progress.load().flags, {});
});

test("exported progress imports back and bad files are rejected", () => {
  const source = memoryProgress();
  source.markLessonRead("css-cascade");
  source.finishAttempt("css", { id: "a1", level: "staff", passed: true, correct: 7, total: 8 });
  source.flagQuestion("css", "css-q3", "");
  const target = memoryProgress();
  target.importText(source.exportText());
  const state = target.load();
  assert.equal(state.lessonsRead["css-cascade"], true);
  assert.equal(state.attempts.css[0].level, "staff");
  assert.ok(state.flags["css-q3"]);
  assert.throws(() => parseProgress("not json"), /not valid JSON/);
  assert.throws(() => parseProgress("{\"hello\":1}"), /does not look like/);
  assert.throws(() => parseProgress("{\"lessonsRead\":{},\"attempts\":{\"css\":1}}"), /not lists/);
});
