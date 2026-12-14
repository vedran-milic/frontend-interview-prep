<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useRoute } from "vue-router";
import { findModule, lessonsForLevel, levelStatus, moduleSummary } from "../content/index.js";
import { progress } from "../store.js";
import { LEVELS, levelLabel } from "../quiz.js";

const route = useRoute();
const isDev = import.meta.env.DEV;
const state = ref(progress.load());
let stop = () => {};
onMounted(() => {
  stop = progress.subscribe((next) => {
    state.value = next;
  });
});
onUnmounted(() => stop());

const module = computed(() => findModule(route.params.moduleId));
const summary = computed(() => (module.value ? moduleSummary(module.value, state.value) : null));

function when(iso) {
  return new Date(iso).toLocaleString();
}
</script>

<template>
  <section v-if="module && summary">
    <p class="meta"><router-link to="/">Track</router-link></p>
    <h1>{{ module.title }}</h1>
    <p class="intro">{{ module.summary }}</p>
    <p class="meta">
      Each level is passed when its latest attempt is at least 80 percent.
      <span v-if="summary.complete" class="complete">All three levels passed.</span>
    </p>
    <p v-if="isDev" class="actions">
      <router-link class="button" :to="`/modules/${module.id}/bank`">Browse all questions (dev)</router-link>
    </p>
    <section v-for="level in LEVELS" :key="level" class="level">
      <div class="level-head">
        <h2>{{ levelLabel(level) }}</h2>
        <p class="meta" :class="{ complete: summary.levels[level].passed }">
          {{ levelStatus(summary.levels[level]) }}
          <template v-if="summary.levels[level].best && !summary.levels[level].passed">
            · best {{ summary.levels[level].best.correct }}/{{ summary.levels[level].best.total }}
          </template>
        </p>
      </div>
      <ol class="lesson-list">
        <li v-for="lesson in lessonsForLevel(module, level)" :key="lesson.id">
          <router-link class="card" :to="`/modules/${module.id}/lessons/${lesson.id}`">
            <span>{{ lesson.title }}</span>
            <span class="meta">{{ state.lessonsRead[lesson.id] ? "Read" : "Unread" }}</span>
          </router-link>
        </li>
      </ol>
      <router-link class="button" :class="{ primary: !summary.levels[level].passed }" :to="`/modules/${module.id}/quiz?level=${level}`">
        {{ summary.levels[level].inProgress ? `Continue the ${levelLabel(level).toLowerCase()} quiz` : `Take the ${levelLabel(level).toLowerCase()} quiz` }}
      </router-link>
    </section>
    <h2 v-if="summary.attempts.length">Past attempts</h2>
    <ul class="history">
      <li v-for="attempt in [...summary.attempts].reverse()" :key="attempt.id">
        <router-link :to="`/modules/${module.id}/results/${attempt.id}`">
          {{ levelLabel(attempt.level) }} · {{ attempt.correct }}/{{ attempt.total }} · {{ attempt.passed ? "Passed" : "Not yet" }} · {{ when(attempt.at) }}
        </router-link>
      </li>
    </ul>
  </section>
  <p v-else>That module is not on this track.</p>
</template>
