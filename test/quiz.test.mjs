import assert from "node:assert/strict";
import test from "node:test";
import { moduleSummary } from "../src/content/index.js";
import { splitInlineCode } from "../src/inlineCode.js";
import { buildQuiz, displayChoices, grade, isOrder, missedIds, refreshAttempt } from "../src/quiz.js";
import { createProgress } from "../src/progress.js";

const questions = Array.from({ length: 12 }, (_, index) => ({
  id: `q${index + 1}`,
  prompt: `Question ${index + 1}`,
  choices: ["a", "b", "c", "d"],
  answer: 0,
  explanation: "Because.",
  source: { title: "MDN", url: "https://developer.mozilla.org/" },
}));

test("a quiz is 8 questions and hides nothing in the data until the UI chooses", () => {
  const quiz = buildQuiz(questions, [], 8, () => 0.1);
  assert.equal(quiz.length, 8);
  assert.equal(new Set(quiz.map((item) => item.id)).size, 8);
  assert.ok(quiz.every((item) => item.chosen === null));
});

test("choices are shuffled per item while chosen and answer stay bank indexes", () => {
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const quiz = buildQuiz(questions, [], 8, random);
  assert.ok(quiz.every((item) => isOrder(item.order, 4)));
  assert.ok(quiz.some((item) => item.order[0] !== 0));
  const item = quiz[0];
  const shown = displayChoices(item);
  assert.deepEqual(shown.map((choice) => choice.index), item.order);
  assert.equal(shown.find((choice) => choice.index === item.answer).text, "a");
  item.chosen = item.answer;
  assert.equal(grade([item]).correct, 1);
  const legacy = { ...item, order: undefined };
  assert.deepEqual(displayChoices(legacy).map((choice) => choice.index), [0, 1, 2, 3]);
  const refreshed = refreshAttempt({ items: [item] }, questions);
  assert.deepEqual(refreshed.items[0].order, item.order);
  assert.equal(refreshed.items[0].chosen, item.answer);
});

test("redo prefers questions missed last time", () => {
  const missed = ["q1", "q2"];
  const quiz = buildQuiz(questions, missed, 8, () => 0.2);
  for (const id of missed) assert.ok(quiz.some((item) => item.id === id));
});

test("half the redo comes from misses when enough were missed", () => {
  const missed = ["q1", "q2", "q3", "q4", "q5", "q6"];
  const quiz = buildQuiz(questions, missed, 8, () => 0.3);
  const fromMissed = quiz.filter((item) => missed.includes(item.id)).length;
  assert.ok(fromMissed >= 4);
});

test("80 percent is a pass, and 6 of 8 is not", () => {
  const items = questions.slice(0, 8).map((question, index) => ({ ...question, chosen: index < 6 ? 0 : 1 }));
  assert.equal(grade(items).passed, false);
  assert.equal(grade(items).needed, 7);
  items[6].chosen = 0;
  assert.equal(grade(items).passed, true);
  assert.deepEqual(missedIds(items), ["q8"]);
});

test("each level follows its own latest attempt, and best stays the highest score", () => {
  const summary = moduleSummary(
    { id: "javascript", lessons: [{ id: "a" }, { id: "b", level: "staff" }] },
    {
      lessonsRead: { a: true },
      inProgress: { javascript: { lead: { id: "x", items: [] } } },
      attempts: {
        javascript: [
          { correct: 8, total: 8, passed: true },
          { correct: 4, total: 8, passed: false },
          { level: "staff", correct: 7, total: 8, passed: true },
        ],
      },
    },
  );
  assert.equal(summary.levels.senior.passed, false);
  assert.equal(summary.levels.senior.latest.correct, 4);
  assert.equal(summary.levels.senior.best.correct, 8);
  assert.equal(summary.levels.staff.passed, true);
  assert.equal(summary.levels.lead.inProgress, true);
  assert.equal(summary.levels.senior.read, 1);
  assert.equal(summary.levels.staff.total, 1);
  assert.equal(summary.passedLevels, 1);
  assert.equal(summary.complete, false);
});

test("a saved attempt picks up the current question text and keeps the answer", () => {
  const saved = {
    id: "a1",
    index: 2,
    items: [{ id: "q1", prompt: "The same loop written with let prints…", choices: ["3 3 3", "0 1 2"], answer: 1, chosen: 1, explanation: "old", source: questions[0].source }],
  };
  const refreshed = refreshAttempt(saved, [{
    ...questions[0],
    id: "q1",
    level: "senior",
    prompt: "What does this print?",
    code: "for (let i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i));\n}",
  }]);
  assert.equal(refreshed.items[0].prompt, "What does this print?");
  assert.match(refreshed.items[0].code, /let i/);
  assert.equal(refreshed.items[0].chosen, 1);
  assert.equal(refreshed.index, 2);
});

test("a quiz stays inside the requested level", () => {
  const mixed = [
    ...questions.map((item) => ({ ...item, level: "senior" })),
    { ...questions[0], id: "staff-only", level: "staff", prompt: "Staff only" },
  ];
  const senior = buildQuiz(mixed, [], 8, () => 0.1, "senior");
  assert.equal(senior.length, 8);
  assert.ok(senior.every((item) => item.level === "senior"));
  assert.equal(senior.some((item) => item.id === "staff-only"), false);
  const staff = buildQuiz(mixed, [], 8, () => 0.1, "staff");
  assert.deepEqual(staff.map((item) => item.id), ["staff-only"]);
});

test("backticks split into inline code and a stray backtick stays text", () => {
  assert.deepEqual(splitInlineCode("Use `ref()` here"), [
    { code: false, text: "Use " },
    { code: true, text: "ref()" },
    { code: false, text: " here" },
  ]);
  assert.deepEqual(splitInlineCode("no pair ` here"), [{ code: false, text: "no pair ` here" }]);
});

test("an old in-progress quiz loads as the senior attempt", () => {
  const memory = new Map();
  memory.set("interview-prep-progress", JSON.stringify({
    lessonsRead: {},
    attempts: {},
    inProgress: { javascript: { id: "old", items: [], index: 0 } },
  }));
  const progress = createProgress({
    getItem: (key) => (memory.has(key) ? memory.get(key) : null),
    setItem: (key, value) => memory.set(key, value),
  });
  assert.equal(progress.load().inProgress.javascript.senior.id, "old");
});

test("progress keeps history and drops the in-progress quiz on submit", () => {
  const memory = new Map();
  const progress = createProgress({
    getItem: (key) => (memory.has(key) ? memory.get(key) : null),
    setItem: (key, value) => memory.set(key, value),
  });
  progress.markLessonRead("js-types");
  progress.startAttempt("javascript", { id: "a1", items: [] });
  assert.ok(progress.load().inProgress.javascript);
  progress.startAttempt("javascript", { id: "a2", level: "staff", items: [] });
  assert.equal(progress.load().inProgress.javascript.staff.id, "a2");
  progress.finishAttempt("javascript", { id: "a1", level: "senior", passed: true, correct: 8, total: 8 });
  assert.equal(progress.load().inProgress.javascript.staff.id, "a2");
  progress.finishAttempt("javascript", { id: "a2", level: "staff", passed: false, correct: 4, total: 8 });
  const state = progress.load();
  assert.equal(state.inProgress.javascript, undefined);
  assert.equal(state.attempts.javascript.length, 2);
  assert.equal(state.lessonsRead["js-types"], true);
  assert.equal(progress.attemptById("javascript", "a1").passed, true);
});
