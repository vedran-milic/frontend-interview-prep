<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { findModule } from "../content/index.js";
import { levelLabel } from "../quiz.js";
import { progress } from "../store.js";

const route = useRoute();
const module = computed(() => findModule(route.params.moduleId));
const attempt = computed(() => progress.attemptById(route.params.moduleId, route.params.attemptId));
const lessonTo = computed(() => {
  if (!module.value || !attempt.value) return "/";
  const lessonId = attempt.value.lessonId || module.value.lessons[0]?.id;
  return `/modules/${module.value.id}/lessons/${lessonId}`;
});
</script>

<template>
  <section v-if="module && attempt">
    <p class="meta"><router-link :to="`/modules/${module.id}`">{{ module.title }}</router-link></p>
    <p class="meta">{{ levelLabel(attempt.level) }}</p>
    <p class="score">{{ attempt.correct }}/{{ attempt.total }}</p>
    <h1>{{ attempt.passed ? "Passed" : "Not yet" }}</h1>
    <p class="intro">
      {{ attempt.needed }} of {{ attempt.total }} is a pass.
      <template v-if="attempt.passed"> The {{ levelLabel(attempt.level).toLowerCase() }} level stays passed until a later attempt at this level scores under 80 percent.</template>
      <template v-else> Review what you missed, reread the lesson, or redo the quiz.</template>
    </p>
    <div class="actions">
      <router-link class="button primary" :to="`/modules/${module.id}/review/${attempt.id}`">Review entire quiz</router-link>
      <router-link class="button" :to="`/modules/${module.id}/review/${attempt.id}?missed=1`">Review missed only</router-link>
      <router-link class="button" :to="`/modules/${module.id}/quiz?level=${attempt.level || 'senior'}&redo=${attempt.id}`">Redo test</router-link>
      <router-link class="button" :to="lessonTo">Back to learning</router-link>
    </div>
  </section>
  <p v-else>That attempt is not saved in this browser.</p>
</template>
