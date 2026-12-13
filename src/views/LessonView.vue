<script setup>
import { computed, watch } from "vue";
import { useRoute } from "vue-router";
import CodeBlock from "../components/CodeBlock.vue";
import RichText from "../components/RichText.vue";
import { findLesson, findModule, lessonLevel, lessonsForLevel } from "../content/index.js";
import { levelLabel } from "../quiz.js";
import { progress } from "../store.js";

const route = useRoute();
const module = computed(() => findModule(route.params.moduleId));
const lesson = computed(() => findLesson(module.value, route.params.lessonId));
const level = computed(() => lessonLevel(lesson.value));
const siblings = computed(() => lessonsForLevel(module.value, level.value));
const nextLesson = computed(() => {
  const index = siblings.value.findIndex((item) => item.id === lesson.value?.id);
  return index >= 0 ? siblings.value[index + 1] || null : null;
});

watch(lesson, (value) => {
  if (value) progress.markLessonRead(value.id);
}, { immediate: true });
</script>

<template>
  <article v-if="module && lesson" class="reading">
    <p class="meta"><router-link :to="`/modules/${module.id}`">{{ module.title }}</router-link> · {{ levelLabel(level) }}</p>
    <h1>{{ lesson.title }}</h1>
    <template v-for="(block, blockIndex) in lesson.blocks" :key="blockIndex">
      <h2 v-if="block.type === 'h'"><RichText :text="block.text" /></h2>
      <p v-else-if="block.type === 'p'"><RichText :text="block.text" /></p>
      <ul v-else-if="block.type === 'ul'">
        <li v-for="item in block.items" :key="item"><RichText :text="item" /></li>
      </ul>
      <CodeBlock v-else-if="block.type === 'code'" :code="block.code ?? block.text" :language="block.language" />
    </template>
    <div class="sources">
      <h2>Sources</h2>
      <a v-for="source in lesson.sources" :key="source.url" :href="source.url" target="_blank" rel="noreferrer">{{ source.title }}</a>
    </div>
    <div class="actions">
      <router-link v-if="nextLesson" class="button primary" :to="`/modules/${module.id}/lessons/${nextLesson.id}`">Next lesson</router-link>
      <router-link v-else class="button primary" :to="`/modules/${module.id}/quiz?level=${level}&from=${lesson.id}`">Take the {{ levelLabel(level).toLowerCase() }} quiz</router-link>
      <router-link class="button" :to="`/modules/${module.id}`">Back to module</router-link>
    </div>
  </article>
  <p v-else>That lesson is not on this track.</p>
</template>
