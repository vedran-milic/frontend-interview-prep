<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import CodeBlock from "../components/CodeBlock.vue";
import RichText from "../components/RichText.vue";
import { findModule } from "../content/index.js";
import { progress } from "../store.js";
import { LEVELS, buildQuiz, displayChoices, grade, levelLabel, missedIds, refreshAttempt } from "../quiz.js";

const route = useRoute();
const router = useRouter();
const module = computed(() => findModule(route.params.moduleId));
const level = computed(() => (LEVELS.includes(String(route.query.level || "")) ? String(route.query.level) : "senior"));
const attempt = ref(null);

watch(
  () => [module.value?.id, level.value, String(route.query.redo || "")],
  () => {
    const current = module.value;
    if (!current) {
      attempt.value = null;
      return;
    }
    const redoId = String(route.query.redo || "");
    const state = progress.load();
    const saved = state.inProgress[current.id]?.[level.value];
    if (!redoId && saved) {
      const refreshed = refreshAttempt(saved, current.questions);
      progress.updateAttempt(current.id, refreshed);
      attempt.value = refreshed;
      return;
    }
    const previous = redoId ? progress.attemptById(current.id, redoId) : null;
    const from = String(route.query.from || previous?.lessonId || current.lessons.at(-1)?.id || "");
    const next = {
      id: crypto.randomUUID(),
      moduleId: current.id,
      lessonId: from,
      level: level.value,
      at: null,
      items: buildQuiz(current.questions, previous ? missedIds(previous.items) : [], undefined, Math.random, level.value),
      index: 0,
    };
    progress.startAttempt(current.id, next);
    attempt.value = next;
  },
  { immediate: true },
);

const item = computed(() => attempt.value?.items[attempt.value.index] || null);

function choose(choice) {
  item.value.chosen = choice;
  progress.updateAttempt(module.value.id, attempt.value);
}

function next() {
  if (item.value.chosen == null) return;
  if (attempt.value.index < attempt.value.items.length - 1) {
    attempt.value.index += 1;
    progress.updateAttempt(module.value.id, attempt.value);
    return;
  }
  const result = grade(attempt.value.items);
  const finished = {
    ...attempt.value,
    at: new Date().toISOString(),
    correct: result.correct,
    total: result.total,
    passed: result.passed,
    needed: result.needed,
  };
  progress.finishAttempt(module.value.id, finished);
  router.push(`/modules/${module.value.id}/results/${finished.id}`);
}
</script>

<template>
  <section v-if="module && item">
    <p class="meta">{{ module.title }} · {{ levelLabel(attempt.level) }} · Question {{ attempt.index + 1 }} of {{ attempt.items.length }}</p>
    <p v-if="item.scenario" class="scenario"><RichText :text="item.scenario" /></p>
    <h1 class="prompt"><RichText :text="item.prompt" /></h1>
    <CodeBlock v-if="item.code" :code="item.code" :language="item.language" />
    <div class="choices">
      <button
        v-for="choice in displayChoices(item)"
        :key="choice.index"
        type="button"
        class="choice"
        :class="{ selected: item.chosen === choice.index }"
        @click="choose(choice.index)"
      >
        <RichText :text="choice.text" />
      </button>
    </div>
    <button class="primary" type="button" :disabled="item.chosen == null" @click="next">
      {{ attempt.index === attempt.items.length - 1 ? "Submit" : "Next" }}
    </button>
  </section>
  <p v-else-if="!module">That module is not on this track.</p>
</template>
