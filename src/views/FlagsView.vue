<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import RichText from "../components/RichText.vue";
import { findModule } from "../content/index.js";
import { progress } from "../store.js";

const state = ref(progress.load());
const copied = ref(false);
let stop = () => {};
onMounted(() => {
  stop = progress.subscribe((next) => {
    state.value = next;
  });
});
onUnmounted(() => stop());

const flags = computed(() =>
  Object.entries(state.value.flags)
    .map(([id, flag]) => {
      const module = findModule(flag.moduleId);
      return { id, ...flag, module, question: module?.questions.find((item) => item.id === id) || null };
    })
    .sort((a, b) => b.at.localeCompare(a.at)),
);

const text = computed(() =>
  flags.value
    .map((flag) => {
      const question = flag.question;
      const prompt = question ? [question.scenario, question.prompt].filter(Boolean).join(" ") : "question no longer in the bank";
      return `- ${flag.id} (${flag.module?.title || flag.moduleId}): ${prompt}\n  Note: ${flag.note || "(no note)"}`;
    })
    .join("\n"),
);

async function copy() {
  await navigator.clipboard.writeText(text.value);
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
}
</script>

<template>
  <section>
    <h1>Flagged questions</h1>
    <p class="intro">Questions you marked as looking wrong in a review. Copy the list, fix each one in its bank under <code>src/content/banks</code>, then remove the flag.</p>
    <p v-if="!flags.length" class="meta">No flags yet. Use “This looks wrong” on any question in a review.</p>
    <div v-else class="actions">
      <button class="primary" type="button" @click="copy">{{ copied ? "Copied" : "Copy as text" }}</button>
    </div>
    <article v-for="flag in flags" :key="flag.id" class="review">
      <p class="tag">{{ flag.id }} · {{ flag.module?.title || flag.moduleId }}</p>
      <p v-if="flag.question?.scenario" class="scenario"><RichText :text="flag.question.scenario" /></p>
      <h2 v-if="flag.question"><RichText :text="flag.question.prompt" /></h2>
      <h2 v-else>This question is no longer in the bank.</h2>
      <p><strong>Note:</strong> {{ flag.note || "No note" }}</p>
      <p v-if="flag.question"><strong>Marked answer:</strong> <RichText :text="flag.question.choices[flag.question.answer]" /></p>
      <div class="actions">
        <a v-if="flag.question" class="button" :href="flag.question.source.url" target="_blank" rel="noreferrer">{{ flag.question.source.title }}</a>
        <button type="button" @click="progress.unflagQuestion(flag.id)">Remove flag</button>
      </div>
    </article>
  </section>
</template>
