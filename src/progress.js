const STORAGE_KEY = "interview-prep-progress";
const LEVELS = ["senior", "staff", "lead"];

export function normalizeInProgress(raw) {
  const inProgress = {};
  for (const [moduleId, value] of Object.entries(raw || {})) {
    if (!value || typeof value !== "object") continue;
    if (Array.isArray(value.items)) {
      inProgress[moduleId] = { senior: { ...value, level: value.level || "senior" } };
    } else {
      inProgress[moduleId] = value;
    }
  }
  return inProgress;
}

export function inProgressLevels(slot) {
  const levels = { senior: false, staff: false, lead: false };
  if (!slot || typeof slot !== "object") return levels;
  if (Array.isArray(slot.items)) {
    levels.senior = true;
    return levels;
  }
  for (const level of LEVELS) levels[level] = Boolean(slot[level]);
  return levels;
}

function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function normalize(parsed) {
  return {
    lessonsRead: isObject(parsed.lessonsRead) ? parsed.lessonsRead : {},
    attempts: isObject(parsed.attempts) ? parsed.attempts : {},
    inProgress: normalizeInProgress(parsed.inProgress),
    flags: isObject(parsed.flags) ? parsed.flags : {},
  };
}

export function parseProgress(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("The file is not valid JSON.");
  }
  if (!isObject(parsed) || !isObject(parsed.lessonsRead) || !isObject(parsed.attempts)) {
    throw new Error("The file does not look like exported interview prep progress.");
  }
  if (Object.values(parsed.attempts).some((history) => !Array.isArray(history))) {
    throw new Error("Attempts in the file are not lists of attempts.");
  }
  return normalize(parsed);
}

export function createProgress(storage) {
  const listeners = new Set();

  function load() {
    try {
      const parsed = JSON.parse(storage.getItem(STORAGE_KEY) || "");
      if (isObject(parsed)) return normalize(parsed);
    } catch {
      /* empty store */
    }
    return { lessonsRead: {}, attempts: {}, inProgress: {}, flags: {} };
  }

  function save(state) {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    for (const listener of listeners) listener(state);
    return state;
  }

  function writeAttempt(moduleId, attempt) {
    const state = load();
    const level = LEVELS.includes(attempt.level) ? attempt.level : "senior";
    const bucket = state.inProgress[moduleId] || {};
    bucket[level] = { ...attempt, level };
    state.inProgress[moduleId] = bucket;
    return save(state);
  }

  return {
    load,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    markLessonRead(lessonId) {
      const state = load();
      state.lessonsRead[lessonId] = true;
      return save(state);
    },
    startAttempt(moduleId, attempt) {
      return writeAttempt(moduleId, attempt);
    },
    updateAttempt(moduleId, attempt) {
      return writeAttempt(moduleId, attempt);
    },
    finishAttempt(moduleId, attempt) {
      const state = load();
      const level = LEVELS.includes(attempt.level) ? attempt.level : "senior";
      const history = state.attempts[moduleId] || [];
      history.push({ ...attempt, level });
      state.attempts[moduleId] = history;
      const bucket = state.inProgress[moduleId];
      if (bucket && !Array.isArray(bucket.items)) {
        delete bucket[level];
        if (!LEVELS.some((name) => bucket[name])) delete state.inProgress[moduleId];
      } else {
        delete state.inProgress[moduleId];
      }
      return save(state);
    },
    flagQuestion(moduleId, questionId, note) {
      const state = load();
      state.flags[questionId] = { moduleId, note: note.trim(), at: new Date().toISOString() };
      return save(state);
    },
    unflagQuestion(questionId) {
      const state = load();
      delete state.flags[questionId];
      return save(state);
    },
    exportText() {
      return JSON.stringify({ ...load(), exportedAt: new Date().toISOString() }, null, 2);
    },
    importText(text) {
      return save(parseProgress(text));
    },
    attemptById(moduleId, attemptId) {
      const state = load();
      return (state.attempts[moduleId] || []).find((attempt) => attempt.id === attemptId) || null;
    },
  };
}
