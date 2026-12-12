export const QUIZ_SIZE = 8;
export const PASS_RATIO = 0.8;
export const LEVELS = ["senior", "staff", "lead"];

export function levelLabel(level) {
  if (level === "staff") return "Staff";
  if (level === "lead") return "Lead";
  return "Senior";
}

export function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

export function neededToPass(total) {
  return Math.ceil(total * PASS_RATIO);
}

export function questionLevel(question) {
  return LEVELS.includes(question?.level) ? question.level : "senior";
}

export function buildQuiz(questions, missedIds = [], size = QUIZ_SIZE, random = Math.random, level = "senior") {
  const selected = questions.filter((question) => questionLevel(question) === level);
  const unique = [...new Map(selected.map((question) => [question.id, question])).values()];
  const missed = new Set(missedIds);
  const missedQuestions = unique.filter((question) => missed.has(question.id));
  const otherQuestions = unique.filter((question) => !missed.has(question.id));
  const target = Math.min(size, unique.length);
  const missedTarget = Math.min(missedQuestions.length, Math.ceil(target / 2));
  const picked = shuffle(missedQuestions, random).slice(0, missedTarget);
  for (const question of shuffle(otherQuestions, random)) {
    if (picked.length >= target) break;
    picked.push(question);
  }
  return shuffle(picked, random).map((question) => ({
    ...questionFields(question),
    order: shuffle(question.choices.map((_, index) => index), random),
    chosen: null,
  }));
}

function questionFields(question) {
  return {
    id: question.id,
    level: questionLevel(question),
    lesson: question.lesson || "",
    scenario: question.scenario || "",
    prompt: question.prompt,
    code: question.code || "",
    language: question.language || "javascript",
    choices: [...question.choices],
    answer: question.answer,
    explanation: question.explanation,
    source: question.source,
  };
}

export function isOrder(order, length) {
  if (!Array.isArray(order) || order.length !== length) return false;
  return [...order].sort((a, b) => a - b).every((value, index) => value === index);
}

export function displayChoices(item) {
  const order = isOrder(item.order, item.choices.length) ? item.order : item.choices.map((_, index) => index);
  return order.map((index) => ({ index, text: item.choices[index] }));
}

export function grade(items) {
  const total = items.length;
  const correct = items.filter((item) => item.chosen === item.answer).length;
  const ratio = total === 0 ? 0 : correct / total;
  return { correct, total, ratio, passed: ratio >= PASS_RATIO - Number.EPSILON, needed: neededToPass(total) };
}

export function missedIds(items) {
  return items.filter((item) => item.chosen !== item.answer).map((item) => item.id);
}

export function refreshAttempt(attempt, questions) {
  const byId = new Map(questions.map((question) => [question.id, question]));
  return {
    ...attempt,
    items: attempt.items.map((item) => {
      const current = byId.get(item.id);
      if (!current) return item;
      const fields = questionFields(current);
      const inRange = Number.isInteger(item.chosen) && item.chosen < fields.choices.length;
      return {
        ...item,
        ...fields,
        order: isOrder(item.order, fields.choices.length) ? item.order : undefined,
        chosen: inRange ? item.chosen : null,
      };
    }),
  };
}
