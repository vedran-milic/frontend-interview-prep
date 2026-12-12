<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useRoute } from "vue-router";
import CodeBlock from "../components/CodeBlock.vue";
import RichText from "../components/RichText.vue";
import { findLesson, findModule } from "../content/index.js";
import { progress } from "../store.js";
import { refreshAttempt } from "../quiz.js";

const route = useRoute();
const module = computed(() => findModule(route.params.moduleId));
const attempt = computed(() => progress.attemptById(route.params.moduleId, route.params.attemptId));
const missedOnly = computed(() => route.query.missed === "1");
const fresh = computed(() => (module.value && attempt.value ? refreshAttempt(attempt.value, module.value.questions) : null));
const items = computed(() => {
  const all = fresh.value?.items || [];
  return missedOnly.value ? all.filter((item) => item.chosen !== item.answer) : all;
});

function lessonFor(item) {
  return findLesson(module.value, item.lesson);
}

const flags = ref(progress.load().flags);
const editing = ref(null);
const note = ref("");
let stop = () => {};
onMounted(() => {
  stop = progress.subscribe((next) => {
    flags.value = next.flags;
  });
});
onUnmounted(() => stop());

function startFlag(item) {
  editing.value = item.id;
  note.value = flags.value[item.id]?.note || "";
}

function saveFlag(item) {
  progress.flagQuestion(module.value.id, item.id, note.value);
  editing.value = null;
}
</script>

<template>
  <section v-if="module && attempt">
    <p class="meta"><router-link :to="`/modules/${module.id}/results/${attempt.id}`">Results</router-link></p>
    <h1>{{ missedOnly ? "Missed questions" : "Entire quiz" }}</h1>
    <p v-if="!items.length" class="intro">You got every question right.</p>
    <article v-for="item in items" :key="item.id" class="review" :class="item.chosen === item.answer ? 'good' : 'bad'">
      <p class="tag" :class="item.chosen === item.answer ? 'good' : 'bad'">{{ item.chosen === item.answer ? "Passed" : "Missed" }}</p>
      <p v-if="item.scenario" class="scenario"><RichText :text="item.scenario" /></p>
      <h2><RichText :text="item.prompt" /></h2>
      <CodeBlock v-if="item.code" :code="item.code" :language="item.language" />
      <p><strong>Your answer:</strong> <RichText :text="item.choices[item.chosen] ?? 'No answer'" /></p>
      <p><strong>Correct answer:</strong> <RichText :text="item.choices[item.answer]" /></p>
      <p><RichText :text="item.explanation" /></p>
      <p class="review-links">
        <a :href="item.source.url" target="_blank" rel="noreferrer">{{ item.source.title }}</a>
        <router-link v-if="lessonFor(item)" :to="`/modules/${module.id}/lessons/${item.lesson}`">Read the lesson: {{ lessonFor(item).title }}</router-link>
      </p>
      <form v-if="editing === item.id" class="flag-form" @submit.prevent="saveFlag(item)">
        <label :for="`note-${item.id}`">What looks wrong?</label>
        <textarea :id="`note-${item.id}`" v-model="note" rows="2" placeholder="For example: the source says the default is 30 days"></textarea>
        <div class="actions">
          <button class="primary" type="submit">Save flag</button>
          <button type="button" @click="editing = null">Cancel</button>
        </div>
      </form>
      <p v-else-if="flags[item.id]" class="flagged">
        Flagged{{ flags[item.id].note ? `: ${flags[item.id].note}` : "" }}
        <button type="button" class="link" @click="startFlag(item)">Edit</button>
        <button type="button" class="link" @click="progress.unflagQuestion(item.id)">Remove</button>
      </p>
      <p v-else><button type="button" class="link" @click="startFlag(item)">This looks wrong</button></p>
    </article>
    <div class="actions">
      <router-link v-if="missedOnly" class="button" :to="`/modules/${module.id}/review/${attempt.id}`">Review entire quiz</router-link>
      <router-link v-else class="button" :to="`/modules/${module.id}/review/${attempt.id}?missed=1`">Review missed only</router-link>
      <router-link class="button" :to="`/modules/${module.id}/quiz?level=${attempt.level || 'senior'}&redo=${attempt.id}`">Redo test</router-link>
      <router-link class="button" :to="`/modules/${module.id}`">Back to module</router-link>
    </div>
  </section>
  <p v-else>That attempt is not saved in this browser.</p>
</template>
