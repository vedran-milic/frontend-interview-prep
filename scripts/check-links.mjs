import { modules } from "../src/content/index.js";

const CONCURRENCY = 8;
const TIMEOUT_MS = 20000;

const urls = new Map();
function add(source, where) {
  if (!source?.url) return;
  const list = urls.get(source.url) || [];
  list.push(where);
  urls.set(source.url, list);
}

for (const module of modules) {
  for (const lesson of module.lessons) for (const source of lesson.sources) add(source, lesson.id);
  for (const question of module.questions) add(question.source, question.id);
}

async function check(url) {
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "user-agent": "Mozilla/5.0 interview-prep link check" },
    });
    return { url, status: response.status, ok: response.ok };
  } catch (error) {
    return { url, status: error.name, ok: false };
  }
}

const queue = [...urls.keys()];
const failures = [];
async function worker() {
  while (queue.length) {
    const result = await check(queue.shift());
    if (!result.ok) failures.push(result);
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

for (const failure of failures) {
  console.log(`fail ${failure.status} ${failure.url}\n  used by ${urls.get(failure.url).join(", ")}`);
}
console.log(`${urls.size} citations checked, ${failures.length} failed.`);
process.exitCode = failures.length ? 1 : 0;
