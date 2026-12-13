import assert from "node:assert/strict";
import test from "node:test";
import { modules } from "../src/content/index.js";
import { LEVELS } from "../src/quiz.js";

const hosts = new Set([
  "developer.mozilla.org",
  "vuejs.org",
  "web.dev",
  "en.wikipedia.org",
  "sre.google",
  "semver.org",
  "datatracker.ietf.org",
  "www.rfc-editor.org",
  "developer.chrome.com",
  "www.typescriptlang.org",
  "vitest.dev",
  "playwright.dev",
  "testing-library.com",
  "cheatsheetseries.owasp.org",
  "owasp.org",
  "www.w3.org",
  "git-scm.com",
  "google.github.io",
  "dora.dev",
  "docs.npmjs.com",
  "vite.dev",
  "martinfowler.com",
]);
const MIN_PER_LEVEL = 12;

function assertCitation(source, label) {
  assert.ok(source?.title, `${label} has no source title`);
  const url = new URL(source.url);
  assert.equal(url.protocol, "https:", label);
  assert.ok(hosts.has(url.hostname), `${label} cites ${source.url}`);
}

test("every question is leveled, unique, linked to a lesson, and cited to a primary doc", () => {
  const ids = new Set();
  for (const module of modules) {
    const lessons = new Map(module.lessons.map((lesson) => [lesson.id, lesson]));
    const counts = { senior: 0, staff: 0, lead: 0 };
    for (const question of module.questions) {
      assert.equal(ids.has(question.id), false, question.id);
      ids.add(question.id);
      assert.ok(LEVELS.includes(question.level), question.id);
      assert.equal(question.choices.length, 4, question.id);
      assert.equal(new Set(question.choices).size, 4, `${question.id} repeats a choice`);
      assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4, question.id);
      assert.ok(question.prompt.length > 0, question.id);
      assert.ok(question.explanation.length > 0, question.id);
      assertCitation(question.source, question.id);
      if (question.code) assert.equal(typeof question.code, "string");
      if (question.scenario) assert.equal(typeof question.scenario, "string");
      const lesson = lessons.get(question.lesson);
      assert.ok(lesson, `${question.id} links to missing lesson ${question.lesson}`);
      assert.ok(
        LEVELS.indexOf(lesson.level) <= LEVELS.indexOf(question.level),
        `${question.id} (${question.level}) links to a ${lesson.level} lesson`,
      );
      counts[question.level] += 1;
    }
    for (const level of LEVELS) {
      assert.ok(counts[level] >= MIN_PER_LEVEL, `${module.id} ${level} has ${counts[level]}`);
    }
  }
});

test("every lesson is leveled, cited, and each level has at least one lesson", () => {
  const ids = new Set();
  for (const module of modules) {
    assert.ok(module.group, `${module.id} has no group`);
    for (const lesson of module.lessons) {
      assert.equal(ids.has(lesson.id), false, lesson.id);
      ids.add(lesson.id);
      assert.ok(LEVELS.includes(lesson.level), lesson.id);
      assert.ok(lesson.blocks.length > 0, lesson.id);
      for (const block of lesson.blocks) {
        assert.ok(["p", "h", "ul", "code"].includes(block.type), `${lesson.id} block ${block.type}`);
        if (block.type === "ul") assert.ok(block.items.length > 0, `${lesson.id} empty list`);
      }
      assert.ok(lesson.sources.length > 0, lesson.id);
      for (const source of lesson.sources) assertCitation(source, lesson.id);
    }
    for (const level of LEVELS) {
      assert.ok(module.lessons.some((lesson) => lesson.level === level), `${module.id} has no ${level} lesson`);
    }
  }
});

test("answer keys that were once wrong stay fixed", () => {
  const all = modules.flatMap((module) => module.questions);
  const memo = all.find((question) => question.id === "sys-q20");
  assert.match(memo.choices[memo.answer], /new object or function/);
  const migrated = all.find((question) => question.id === "js-q36");
  assert.match(migrated.choices[migrated.answer], /old import is gone/);
});
