import { javascriptModule } from "./javascript.js";
import { vueModule } from "./vue.js";
import { browserModule } from "./browser.js";
import { systemModule } from "./system.js";
import { designModule } from "./design.js";
import { algorithmsModule } from "./algorithms.js";
import { cachingModule } from "./caching.js";
import { leadershipModule } from "./leadership.js";
import { typescriptModule } from "./typescript.js";
import { testingModule } from "./testing.js";
import { securityModule } from "./security.js";
import { accessibilityModule } from "./accessibility.js";
import { gitModule } from "./git.js";
import { cssModule } from "./css.js";
import { inProgressLevels } from "../progress.js";
import { LEVELS, questionLevel } from "../quiz.js";

export const modules = [
  javascriptModule, typescriptModule,
  vueModule,
  browserModule, cssModule, accessibilityModule, securityModule, cachingModule,
  systemModule, designModule, algorithmsModule,
  testingModule, gitModule, leadershipModule,
];

export const GROUPS = ["Language", "Framework", "Platform", "Architecture", "Practice"];

export function modulesByGroup() {
  return GROUPS.map((group) => ({ group, modules: modules.filter((module) => module.group === group) }));
}

export function findModule(id) {
  return modules.find((module) => module.id === id) || null;
}

export function findLesson(module, lessonId) {
  return module?.lessons.find((lesson) => lesson.id === lessonId) || null;
}

export function lessonLevel(lesson) {
  return questionLevel(lesson);
}

export function lessonsForLevel(module, level) {
  return (module?.lessons || []).filter((lesson) => lessonLevel(lesson) === level);
}

function scoreOf(attempt) {
  return attempt.total ? attempt.correct / attempt.total : 0;
}

function summarizeAttempts(attempts) {
  const latest = attempts[attempts.length - 1] || null;
  const best = attempts.reduce((top, attempt) => (!top || scoreOf(attempt) > scoreOf(top) ? attempt : top), null);
  return { latest, best, passed: Boolean(latest?.passed), attempts };
}

export function moduleSummary(module, state) {
  const attempts = state.attempts[module.id] || [];
  const inProgress = inProgressLevels(state.inProgress[module.id]);
  const levels = {};
  for (const level of LEVELS) {
    const lessons = lessonsForLevel(module, level);
    levels[level] = {
      ...summarizeAttempts(attempts.filter((attempt) => questionLevel(attempt) === level)),
      inProgress: inProgress[level],
      read: lessons.filter((lesson) => state.lessonsRead[lesson.id]).length,
      total: lessons.length,
    };
  }
  return {
    read: module.lessons.filter((lesson) => state.lessonsRead[lesson.id]).length,
    total: module.lessons.length,
    levels,
    passedLevels: LEVELS.filter((level) => levels[level].passed).length,
    complete: LEVELS.every((level) => levels[level].passed),
    inProgress: LEVELS.some((level) => inProgress[level]),
    inProgressLevels: inProgress,
    attempts,
  };
}

export function levelStatus(levelSummary) {
  if (levelSummary.passed) return "passed";
  if (levelSummary.latest) return `${levelSummary.latest.correct}/${levelSummary.latest.total}`;
  if (levelSummary.inProgress) return "in progress";
  return "not taken";
}
