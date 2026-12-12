import { LEVELS, questionLevel } from "./quiz.js";

function lessonText(lesson) {
  return lesson.blocks
    .map((block) => [block.text, block.code, ...(block.items || [])].filter(Boolean).join("\n"))
    .join("\n");
}

function questionText(question) {
  return [question.scenario, question.prompt, question.code, ...question.choices, question.explanation].filter(Boolean).join("\n");
}

function snippet(text, term, radius = 70) {
  const flat = text.replace(/`/g, "").replace(/\s+/g, " ");
  const at = flat.toLowerCase().indexOf(term);
  if (at < 0) return "";
  const start = Math.max(0, at - radius);
  const end = Math.min(flat.length, at + term.length + radius);
  return `${start > 0 ? "…" : ""}${flat.slice(start, end)}${end < flat.length ? "…" : ""}`;
}

export function searchContent(modules, query, limit = 60) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const matches = (text) => {
    const lower = text.toLowerCase();
    return terms.every((term) => lower.includes(term));
  };
  const results = [];
  for (const module of modules) {
    for (const lesson of module.lessons) {
      const text = `${lesson.title}\n${lessonText(lesson)}`;
      if (!matches(text)) continue;
      results.push({
        kind: "lesson",
        id: lesson.id,
        module,
        level: questionLevel(lesson),
        title: lesson.title,
        snippet: snippet(lessonText(lesson), terms[0]),
        to: `/modules/${module.id}/lessons/${lesson.id}`,
      });
    }
    for (const question of module.questions) {
      if (!matches(questionText(question))) continue;
      results.push({
        kind: "question",
        id: question.id,
        module,
        level: questionLevel(question),
        title: question.prompt,
        lesson: question.lesson,
        question,
        to: `/modules/${module.id}/lessons/${question.lesson}`,
      });
    }
  }
  const rank = (result) => (result.kind === "lesson" ? 0 : 1) * 10 + LEVELS.indexOf(result.level);
  return results.sort((a, b) => rank(a) - rank(b)).slice(0, limit);
}
