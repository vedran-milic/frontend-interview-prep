<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import CodeBlock from "../components/CodeBlock.vue";
import RichText from "../components/RichText.vue";
import { findLesson, findModule, lessonsForLevel } from "../content/index.js";
import { LEVELS, levelLabel } from "../quiz.js";

const route = useRoute();
const module = computed(() => findModule(route.params.moduleId));
const levelFilter = computed(() => {
  const value = String(route.query.level || "");
  return LEVELS.includes(value) ? value : null;
});

const groups = computed(() => {
  if (!module.value) return [];
  const levels = levelFilter.value ? [levelFilter.value] : LEVELS;
  return levels.map((level) => {
    const lessons = lessonsForLevel(module.value, level);
    return {
      level,
      lessons: lessons.map((lesson) => ({
        lesson,
        questions: module.value.questions.filter((question) => question.lesson === lesson.id && question.level === level),
      })).filter((group) => group.questions.length > 0),
      orphans: module.value.questions.filter(
        (question) => question.level === level && !lessons.some((lesson) => lesson.id === question.lesson),
      ),
    };
  });
});

const total = computed(() => (module.value ? module.value.questions.filter((question) => !levelFilter.value || question.level === levelFilter.value).length : 0));

function lessonTitle(lessonId) {
  return findLesson(module.value, lessonId)?.title || lessonId;
}
</script>

<template>
  <section v-if="module" class="bank">
    <p class="meta">
      <router-link :to="`/modules/${module.id}`">{{ module.title }}</router-link>
      · Dev only
    </p>
    <h1>Question bank</h1>
    <p class="intro">All {{ total }} authored questions for this module, in lesson order. Not shuffled.</p>
    <div class="actions">
      <router-link class="button" :class="{ primary: !levelFilter }" :to="`/modules/${module.id}/bank`">All levels</router-link>
      <router-link
        v-for="level in LEVELS"
        :key="level"
        class="button"
        :class="{ primary: levelFilter === level }"
        :to="`/modules/${module.id}/bank?level=${level}`"
      >{{ levelLabel(level) }}</router-link>
    </div>
    <section v-for="group in groups" :key="group.level" class="level">
      <h2>{{ levelLabel(group.level) }}</h2>
      <template v-for="block in group.lessons" :key="block.lesson.id">
        <h3 class="bank-lesson">{{ block.lesson.title }} <span class="meta">{{ block.lesson.id }} · {{ block.questions.length }}</span></h3>
        <article v-for="(question, index) in block.questions" :key="question.id" class="review">
          <p class="tag">{{ question.id }} · {{ index + 1 }}/{{ block.questions.length }}</p>
          <p v-if="question.scenario" class="scenario"><RichText :text="question.scenario" /></p>
          <h2 class="prompt"><RichText :text="question.prompt" /></h2>
          <CodeBlock v-if="question.code" :code="question.code" :language="question.language" />
          <ol class="choices bank-choices">
            <li v-for="(choice, choiceIndex) in question.choices" :key="choiceIndex" :class="{ good: choiceIndex === question.answer }">
              <RichText :text="choice" />
              <span v-if="choiceIndex === question.answer" class="tag good"> Answer</span>
            </li>
          </ol>
          <p><RichText :text="question.explanation" /></p>
          <p class="review-links">
            <a :href="question.source.url" target="_blank" rel="noreferrer">{{ question.source.title }}</a>
            <router-link :to="`/modules/${module.id}/lessons/${question.lesson}`">Lesson: {{ lessonTitle(question.lesson) }}</router-link>
          </p>
        </article>
      </template>
      <article v-for="question in group.orphans" :key="question.id" class="review bad">
        <p class="tag bad">{{ question.id }} · missing lesson {{ question.lesson }}</p>
        <h2 class="prompt"><RichText :text="question.prompt" /></h2>
      </article>
    </section>
  </section>
  <p v-else>That module is not on this track.</p>
</template>
