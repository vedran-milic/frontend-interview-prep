<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import RichText from "../components/RichText.vue";
import { modules } from "../content/index.js";
import { levelLabel } from "../quiz.js";
import { searchContent } from "../search.js";

const route = useRoute();
const router = useRouter();
const query = ref(String(route.query.q || ""));
const results = computed(() => searchContent(modules, query.value));

watch(query, (value) => {
  router.replace({ query: value ? { q: value } : {} });
});
</script>

<template>
  <section>
    <h1>Search</h1>
    <p class="intro">Searches lesson text and every question's scenario, prompt, code, choices, and explanation.</p>
    <input v-model="query" class="search" type="search" placeholder="For example: stale-while-revalidate" aria-label="Search lessons and questions" autofocus />
    <p v-if="query && !results.length" class="meta">Nothing matches every word of “{{ query }}”.</p>
    <p v-else-if="results.length" class="meta">{{ results.length }} results{{ results.length >= 60 ? ", showing the first 60" : "" }}.</p>
    <article v-for="result in results" :key="result.id" class="review">
      <p class="tag">{{ result.kind }} · {{ result.module.title }} · {{ levelLabel(result.level) }}</p>
      <h2 v-if="result.kind === 'lesson'"><router-link :to="result.to">{{ result.title }}</router-link></h2>
      <p v-if="result.kind === 'question' && result.question.scenario" class="scenario"><RichText :text="result.question.scenario" /></p>
      <h2 v-if="result.kind === 'question'"><RichText :text="result.title" /></h2>
      <p v-if="result.snippet" class="meta">{{ result.snippet }}</p>
      <details v-if="result.kind === 'question'">
        <summary>Show answer</summary>
        <p><strong>Answer:</strong> <RichText :text="result.question.choices[result.question.answer]" /></p>
        <p><RichText :text="result.question.explanation" /></p>
        <p class="review-links">
          <a :href="result.question.source.url" target="_blank" rel="noreferrer">{{ result.question.source.title }}</a>
          <router-link :to="result.to">Read the lesson</router-link>
        </p>
      </details>
    </article>
  </section>
</template>
