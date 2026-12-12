export function question(id, level, prompt, choices, answer, explanation, source, code, language) {
  const item = { id, level, prompt, choices, answer, explanation, source };
  if (code) {
    item.code = code;
    item.language = language || "javascript";
  }
  return item;
}

export function scenario(text, item) {
  return { ...item, scenario: text };
}

export function inLesson(lessonId, items) {
  return items.map((item) => ({ ...item, lesson: lessonId }));
}
